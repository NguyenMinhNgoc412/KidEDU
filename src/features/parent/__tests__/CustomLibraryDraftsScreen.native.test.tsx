import { fireEvent, render } from "@testing-library/react-native";

import { ApiRequestError } from "@/api/localClient";
import { CustomLibraryDraftsScreen } from "../CustomLibraryDraftsScreen";

const mockSave = jest.fn();
const mockRemove = jest.fn();
const mockExport = jest.fn();
const mockRead = jest.fn();
const draft = {
  id: "draft",
  revision: 1,
  document: { schemaVersion: 1, title: "Gia đình", targets: [] }
};
let mockDraft = draft;

jest.mock("../exportCustomLibraryDraft", () => ({
  exportCustomLibraryDraft: (value: unknown) => mockExport(value)
}));
jest.mock("../useCustomLibraryDrafts", () => ({
  useCustomLibraryDrafts: () => ({
    list: { isSuccess: true, data: [{ id: draft.id, title: draft.document.title }] },
    detail: { data: mockDraft, refetch: mockRead },
    save: { mutateAsync: mockSave },
    remove: { mutateAsync: mockRemove }
  })
}));

beforeEach(() => {
  jest.resetAllMocks();
  mockDraft = draft;
});

it("pins the editing revision and keeps input after a conflict", async () => {
  mockSave.mockRejectedValue(new ApiRequestError(409, "CONFLICT"));
  const screen = await render(<CustomLibraryDraftsScreen familyId="family" canWrite />);
  await fireEvent.press(screen.getByRole("button", { name: "Gia đình" }));
  await fireEvent.changeText(screen.getByLabelText("Tên bộ học"), "Bộ của con");
  mockDraft = { ...draft, revision: 2 };
  await screen.rerender(<CustomLibraryDraftsScreen familyId="family" canWrite />);
  await fireEvent.press(screen.getByRole("button", { name: "Lưu bản nháp" }));

  expect(mockSave).toHaveBeenCalledWith({
    id: draft.id,
    revision: 1,
    document: { ...draft.document, title: "Bộ của con" }
  });
  expect(screen.getByDisplayValue("Bộ của con")).toBeOnTheScreen();
  expect(screen.getByRole("alert")).toHaveTextContent(/Bản nháp đã thay đổi/);
});

it("lets an expired subscriber export and deliberately delete an owned draft", async () => {
  const screen = await render(<CustomLibraryDraftsScreen familyId="family" canWrite={false} />);
  expect(screen.queryByRole("button", { name: "Tạo bản nháp" })).toBeNull();
  await fireEvent.press(screen.getByRole("button", { name: "Gia đình" }));
  expect(screen.queryByRole("button", { name: "Lưu bản nháp" })).toBeNull();
  await fireEvent.press(screen.getByRole("button", { name: "Xuất bản đã lưu" }));
  expect(mockExport).toHaveBeenCalledWith(draft);
  await fireEvent.press(screen.getByRole("button", { name: "Xóa bản nháp" }));
  expect(mockRemove).not.toHaveBeenCalled();
  await fireEvent.press(screen.getByRole("button", { name: "Xác nhận xóa bản nháp" }));
  expect(mockRemove).toHaveBeenCalledWith({ id: draft.id, revision: 1 });
});
