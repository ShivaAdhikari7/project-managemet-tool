import { useState } from "react";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Control, FieldPath, FieldValues } from "react-hook-form";

interface FormFileUploadProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  accept?: string;
  multiple?: boolean;
  dragDrop?: boolean;
  required?: boolean;
}

export function FormFileUpload<T extends FieldValues>({
  control,
  name,
  label,
  accept,
  multiple = false,
  dragDrop = false,
  required = false,
}: FormFileUploadProps<T>) {
  const [isDragOver, setIsDragOver] = useState(false);

  if (!dragDrop) {
    return (
      <FormField
        control={control}
        name={name}
        render={({ field }) => (
          <FormItem>
            <FormLabel>
              {label}
              {required && " *"}
            </FormLabel>
            <FormControl>
              <Input
                type="file"
                multiple={multiple}
                accept={accept}
                onChange={(e) => {
                  const files = e.target.files
                    ? Array.from(e.target.files)
                    : [];
                  field.onChange(multiple ? files : files[0]);
                }}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    );
  }

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        const handleDragOver = (e: React.DragEvent) => {
          e.preventDefault();
          e.stopPropagation();
          setIsDragOver(true);
        };

        const handleDragEnter = (e: React.DragEvent) => {
          e.preventDefault();
          e.stopPropagation();
          setIsDragOver(true);
        };

        const handleDragLeave = (e: React.DragEvent) => {
          e.preventDefault();
          e.stopPropagation();
          // Only set drag over to false if we're leaving the drop zone entirely
          if (
            e.currentTarget &&
            !e.currentTarget.contains(e.relatedTarget as Node)
          ) {
            setIsDragOver(false);
          }
        };

        const handleDrop = (e: React.DragEvent) => {
          e.preventDefault();
          e.stopPropagation();
          setIsDragOver(false);

          const files = Array.from(e.dataTransfer.files);
          const filteredFiles = accept
            ? files.filter((file) => {
                const acceptTypes = accept
                  .split(",")
                  .map((type) => type.trim());
                return acceptTypes.some((acceptType) => {
                  if (acceptType.includes("*")) {
                    const baseType = acceptType.split("/")[0];
                    return file.type.startsWith(baseType);
                  }
                  return file.type === acceptType;
                });
              })
            : files;

          if (filteredFiles.length > 0) {
            field.onChange(multiple ? filteredFiles : filteredFiles[0]);
          }
        };

        const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          const files = e.target.files ? Array.from(e.target.files) : [];
          field.onChange(multiple ? files : files[0]);
        };

        return (
          <FormItem>
            <FormLabel>
              {label}
              {required && " *"}
            </FormLabel>
            <FormControl>
              <div
                className={`relative border-2 border-dashed rounded-lg p-6 transition-colors ${
                  isDragOver
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-300 hover:border-gray-400"
                }`}
                onDragOver={handleDragOver}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <Input
                  type="file"
                  multiple={multiple}
                  accept={accept}
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                {/* <div className="text-center pointer-events-none">
                  <div className="text-gray-600">
                    {isDragOver ? (
                      <p className="text-blue-600 font-medium">
                        Drop files here...
                      </p>
                    ) : (
                      <>
                        <p className="font-medium">
                          Drop files here or click to browse
                        </p>
                        {accept && (
                          <p className="text-sm text-gray-500 mt-1">
                            Supports: {accept}
                          </p>
                        )}
                      </>
                    )}
                  </div>
                </div> */}
                {field.value && (
                  <div className="mt-3 text-sm text-gray-600 pointer-events-none">
                    {Array.isArray(field.value)
                      ? `${field.value.length} file(s) selected`
                      : "1 file selected"}
                  </div>
                )}
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
}
