CREATE TABLE "custom_library_drafts" (
  "id" UUID NOT NULL,
  "family_id" UUID NOT NULL REFERENCES "families"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
  "revision" INTEGER NOT NULL DEFAULT 1 CHECK ("revision" > 0),
  "document" JSONB NOT NULL,
  "deleted_at" TIMESTAMPTZ(3),
  PRIMARY KEY ("family_id", "id")
);
