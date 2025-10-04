import { createTheme } from "flowbite-react";

export const customTheme = createTheme({
  sidebar: {
    root: {
      base: "h-full overflow-y-auto overflow-x-hidden bg-[#F7FAFD] dark:bg-[#212121] px-1 py-4",
      inner:
        "h-full overflow-y-auto overflow-x-hidden rounded-sm bg-[#F7FAFD] py-4 dark:bg-[#212121]",
    },
  },
  table: {
    row: {
      striped:
        "odd:bg-white even:bg-gray-100 odd:dark:bg-gray-800 even:dark:bg-gray-700 cursor-pointer",
    },
  },
});
