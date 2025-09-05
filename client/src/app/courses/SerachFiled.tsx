"use client";
import SelectFilter from "@/components/SelectFilter";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useOptimistic, useState, useTransition } from "react";

interface Category {
  name: string;
  label: string;
}
interface SearchFiledProps {
  children: React.ReactNode;
  categorys: Category[];
}

export default function SearchFields({
  children,
  categorys,
}: SearchFiledProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [optimisticFilter, setOptimisticFilter] = useOptimistic({
    categorys: searchParams.getAll("categorys"),
    price_min: searchParams.get("price_min") || "",
    price_max: searchParams.get("price_max") || "",
    sort: searchParams.get("sort") || "",
  });

  const [ispending, setTransition] = useTransition();

  function updateFilter(categoryFilter: Partial<typeof optimisticFilter>) {
    const newFilters = { ...optimisticFilter, ...categoryFilter };
    const newSearchParms = new URLSearchParams(searchParams);

    Object.entries(newFilters).forEach(([key, value]) => {
      newSearchParms.delete(key);
      if (Array.isArray(value)) {
        value.forEach((v) => newSearchParms.append(key, v));
      } else if (typeof value === "string" && value !== "") {
        newSearchParms.set(key, value);
      }
    });

    newSearchParms.delete("page");
    setTransition(() => {
      setOptimisticFilter(newFilters);
      router.push(`/courses?${newSearchParms.toString()}`);
    });
  }

  return (
    <div className="max-w-[1580px] group mx-auto px-10 py-12 flex flex-col items-center lg:items-start lg:flex-row gap-6 lg:gap-8">
      <aside
        className="basis-1/5 space-y-4 l lg:sticky  top-20"
        data-pending={ispending ? "" : undefined}
      >
        <h1 className="text-xl font-bold ">Collection</h1>
        <div className="space-y-3">
          <CollectionFilter
            categorys={categorys}
            updateCollectionFilter={(categorys) => updateFilter({ categorys })}
            selectedCollection={optimisticFilter.categorys}
          />
          <PriceFilter
            priceMax={optimisticFilter.price_max}
            priceMin={optimisticFilter.price_min}
            updatePrice={(price_Min, price_Max) =>
              updateFilter({
                price_max: price_Max,
                price_min: price_Min,
              })
            }
          />
        </div>
      </aside>
      <div className="flex items-center lg:items-end  w-full flex-col gap-12">
        <div className="flex  md:justify-end">
          <SelectFilter
            sort={optimisticFilter.sort}
            updateSort={(sort) => updateFilter({ sort })}
          />
        </div>
        {children}
      </div>
    </div>
  );
}

interface collectionFilterProps {
  categorys: Category[];
  selectedCollection: string[];
  updateCollectionFilter: (value: string[]) => void;
}
function CollectionFilter({
  categorys,
  selectedCollection,
  updateCollectionFilter,
}: collectionFilterProps) {
  return (
    <ul className="space-y-3">
      {categorys?.map((collection, index) => (
        <li key={index}>
          <label className="flex items-center gap-1.5">
            <Checkbox
              id={collection.label}
              checked={selectedCollection.includes(collection.label)}
              onCheckedChange={(checked) =>
                updateCollectionFilter(
                  checked
                    ? [...selectedCollection, collection.label]
                    : selectedCollection.filter(
                        (col) => col !== collection.label
                      )
                )
              }
            />
            <span className="line-clamp-1 break-all">{collection.name}</span>
          </label>
        </li>
      ))}
    </ul>
  );
}

interface PriceFilterprops {
  priceMin: string | undefined;
  priceMax: string | undefined;
  updatePrice: (min: string | undefined, max: string | undefined) => void;
}

function PriceFilter({ priceMin, priceMax, updatePrice }: PriceFilterprops) {
  const [minValue, setMinValue] = useState(priceMin || "");
  const [maxValue, setMaxValue] = useState(priceMax || "");
  useEffect(() => {
    setMinValue(priceMin || "");
    setMaxValue(priceMax || "");
  }, [priceMin, priceMax]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    updatePrice(minValue, maxValue);
  }

  return (
    <div className="space-y-3">
      <h1 className="font-medium text-xl">Price</h1>
      <form className="flex  gap-2 items-center" onSubmit={handleSubmit}>
        <Input
          value={minValue}
          min="1"
          onChange={(e) => setMinValue(e.target.value)}
          placeholder="Min"
          className="w-20 "
        />
        <span>-</span>
        <Input
          value={maxValue}
          min="1"
          onChange={(e) => setMaxValue(e.target.value)}
          placeholder="Max"
          className="w-20"
        />
        <Button type="submit" className="cursor-pointer w-25 rounded-none">
          Ok
        </Button>
      </form>
    </div>
  );
}
