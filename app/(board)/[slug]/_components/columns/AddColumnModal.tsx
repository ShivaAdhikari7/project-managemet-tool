import { useForm } from "react-hook-form";
import { ColumnFormSchema } from "@/schema/columns";
import { useMutation } from "convex/react";
import { z } from "zod";
import { toast } from "sonner";

import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";

import {
  Dialog,
  DialogHeader,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import {
  Form,
  FormField,
  FormMessage,
  FormItem,
  FormLabel,
  FormControl,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";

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
          `${result.addedColumn.name} Column is added successfully`
        );
        form.reset({
          project_id: "",
          created_by: "",
          name: "",
        });
        setIsOpen(false);
      } else {
        throw new Error("Failed to add column - no result returned");
      }
    } catch (err) {
      console.error("Error adding column:", err);
      toast.error("Something went wrong. Unable to create column");
    }
  }

  return (
    <>
      <Dialog open={open} onOpenChange={setIsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="mb-4 text-2xl">Add New Column</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg">Column Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter column name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button
                variant="primary"
                className="mt-6"
                type="submit"
                disabled={form.formState.isSubmitting}
              >
                {form.formState.isSubmitting ? "Adding..." : "Submit"}
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </>
  );
}
