"use client";

import * as React from "react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";

export function DatePicker() {
  const [date, setDate] = React.useState<Date | undefined>();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          data-empty={!date}
          className="w-[280px] justify-between text-left font-normal rounded-lg border border-gray-300 px-3 py-2 shadow-sm hover:border-blue-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-gray-700 data-[empty=true]:text-gray-400"
        >
          <span>{date ? format(date, "PPP") : "Pick a date"}</span>
          <CalendarIcon className="w-5 h-5 text-gray-400" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          selected={date}
          onSelect={(selectedDate) => setDate(selectedDate)}
          className="rounded-md border border-gray-200 shadow-sm"
        />
      </PopoverContent>
    </Popover>
  );
}
