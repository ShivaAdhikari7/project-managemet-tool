import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ColumnFormSchema } from "@/schema/columns";
import { useMutation, useQuery } from "convex/react";
import { z } from "zod";
import { toast } from "sonner";

import { api } from "@/convex/_generated/api";

import {
  Dialog,
  DialogHeader,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";

import { FormInput } from "@/components/shared/form/FormInput";

interface AddColumnDialogProps {
  project_id: string;
  open: boolean;
  setIsOpen: (open: boolean) => void;
}

export function AddColumnModal({
  project_id,
  open,
  setIsOpen,
}: AddColumnDialogProps) {
  const addColumn = useMutation(api.columns.addColumn);
  const user = useQuery(api.users.getCurrentUser);

  const form = useForm<z.infer<typeof ColumnFormSchema>>({
    resolver: zodResolver(ColumnFormSchema),
    defaultValues: {
      project_id: "",
      created_by: "",
      name: "",
    },
  });

  async function onSubmit(values: z.infer<typeof ColumnFormSchema>) {
    try {
      const payload = {
        name: values.name.trim(),
        project_id: project_id,
        created_by: user?.id || "",
      };

      const result = await addColumn(payload);

      if (result?.success && result.addedColumn) {
        toast.success(
          `Column "${result.addedColumn.name}" created successfully`
        );
        form.reset();
        setIsOpen(false);
      } else {
        throw new Error("No result returned from addColumn");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to create column");
    }
  }

  return (
    <Dialog open={open} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="mb-4 text-2xl">Add New Column</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormInput
              control={form.control}
              name="name"
              label="Column Name"
              placeholder="Enter column name"
              required
            />

            <div className="flex gap-4">
              <Button
                variant="primary"
                type="submit"
                disabled={form.formState.isSubmitting}
              >
                {form.formState.isSubmitting ? "Creating..." : "Create Column"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
