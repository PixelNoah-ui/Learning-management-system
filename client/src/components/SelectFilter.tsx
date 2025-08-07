import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface SelectFilterProps {
  sort: string;
  updateSort: (value: string) => void;
}

export default function SelectFilter({ updateSort, sort }: SelectFilterProps) {
  return (
    <Select onValueChange={(value) => updateSort(value)}>
      <SelectTrigger className="max-w-[300px]">
        <span>Sort By :</span>
        <SelectValue placeholder={sort || "latest"} />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectItem value="latest">Newest</SelectItem>
          <SelectItem value="price_asc"> Price(low to High)</SelectItem>
          <SelectItem value="price_desc">Price(high to lower)</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
