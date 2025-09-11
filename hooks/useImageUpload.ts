import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";

export function useImageUpload() {
  const generateUploadUrl = useMutation(api.files.generateUploadUrl);
  const saveImage = useMutation(api.files.saveImage);

  const uploadImages = async (files: File[]) => {
    const storageIds = [];

    for (const file of files) {
      const uploadUrl = await generateUploadUrl();
      const result = await fetch(uploadUrl, {
        method: "POST",
        headers: { "Content-Type": file.type },
        body: file,
      });
      const { storageId } = await result.json();
      const savedId = await saveImage({ storageId });
      storageIds.push(savedId);
    }
    return storageIds;
  };

  return { uploadImages };
}
