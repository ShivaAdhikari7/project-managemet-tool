import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronRight, Upload, X } from "lucide-react";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useImageUpload } from "@/hooks/useImageUpload";

interface TaskAttachmentsProps {
  taskId: string;
  attachments: string[];
}
export const TaskAttachments = ({
  taskId,
  attachments,
}: TaskAttachmentsProps) => {
  const [open, setOpen] = useState(false);
  const [viewingImage, setViewingImage] = useState<string | null>(null);
  const [isuploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const attachmentUrls = useQuery(api.files.getAttachmentUrls, {
    storageIds: attachments,
  });

  const updateTaskAttachments = useMutation(api.tasks.updateTaskAttachments);

  const { uploadImages } = useImageUpload();

  const handleUploadClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    fileInputRef.current?.click();
  };
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e?.target.files || []);
    if (!files.length) return;

    setIsUploading(true);
    try {
      const newStorageIds = await uploadImages(files);
      const updatedAttachments = [...attachments, ...newStorageIds];

      await updateTaskAttachments({
        taskId,
        attachments: updatedAttachments,
      });
      toast.success("Attachments uploaded sucessfully");
    } catch (err) {
      toast.error("Failed to upload attachments");
    }
  };

  const handleDeleteAttachment = async (storageId: string) => {
    const updatedAttachments = attachments.filter((id) => id !== storageId);
    try {
      await updateTaskAttachments({
        taskId,
        attachments: updatedAttachments,
      });
      toast.success("Attachment deleted");
    } catch (err) {
      toast.error("Failed to delete attachment");
    }
  };
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 font-semibold text-lg mb-2 transition-all duration-300"
      >
        {open ? (
          <ChevronDown className="w-5 h-5" />
        ) : (
          <ChevronRight className="w-5 h-5" />
        )}
        Attachments{" "}
        <span className="text-muted-foreground">({attachments.length})</span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex justify-end">
              <Button
                type="button"
                disabled={isuploading}
                onClick={handleUploadClick}
                className="cursor-pointer mb-4"
              >
                <Upload size={16} className="mr-2" />
                {isuploading ? "Uploading" : "Upload files"}
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/jpeg, image/png, image/jpg, image/svg+xml"
                onChange={handleFileUpload}
                disabled={isuploading}
                className="hidden"
                style={{ display: "none" }}
              />
            </div>

            {attachments.length === 0 && <p>No attachments</p>}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {attachmentUrls?.map((item, index) => (
                <div
                  key={attachments[index]}
                  className="relative group border cursor-pointer hover:opacity-80 transition-opacity"
                >
                  <img
                    src={item.url || ""}
                    alt={`Attachment ${index + 1}`}
                    className="w-full h-24 object-cover rounded cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => setViewingImage(item.url)}
                  />
                  <div className="absolute top-1 right-1  opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleDeleteAttachment(attachments[index]);
                      }}
                      className="bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                    >
                      <X size={12} className="cursor-pointer" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            {viewingImage && (
              <div
                className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50"
                onClick={() => setViewingImage(null)}
              >
                <div className="relative max-w-4xl max-h-full p-4">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setViewingImage(null);
                    }}
                    className="absolute top-2 right-2 text-white bg-black bg-opacity-50 rounded-full p-2 hover:bg-opacity-70 transition-all"
                  >
                    <X size={20} />
                  </button>
                  <img
                    src={viewingImage}
                    alt="Full size attachment"
                    className="max-w-full max-h-full object-contain"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
