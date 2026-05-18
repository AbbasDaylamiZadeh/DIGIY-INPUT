"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import PriceInput from "@/components/ui/price-input"

export default function Page() {
  const [value1, setValue1] = useState<number | null>(null)
  const [value2, setValue2] = useState<number | null>(null)
  const [value3, setValue3] = useState<number | null>(null)

  return (
    <div className="flex min-h-svh w-full p-6">
      <div className="mx-auto flex w-full max-w-md min-w-0 flex-col items-center justify-center gap-6 text-sm leading-loose">
        <div>
          <h1 className="text-lg font-medium">PriceInput Component Test</h1>
          <p className="text-muted-foreground">
            Test the globally reusable PriceInput component with different
            locales and configurations!
          </p>
        </div>

        <div className="w-full space-y-4">
          <h2 className="font-medium">English Locale (en-US)</h2>
          <PriceInput
            locale="en-US"
            placeholder="Enter price"
            prefix="$"
            value={value1}
            onChange={setValue1}
          />
          <p className="text-xs text-muted-foreground">Value: {value1}</p>
        </div>

        <div className="w-full space-y-4">
          <h2 className="font-medium">Persian Locale (fa-IR)</h2>
          <PriceInput
            locale="fa-IR"
            placeholder="قیمت را وارد کنید"
            suffix="تومان"
            value={value2}
            onChange={setValue2}
          />
          <p className="text-xs text-muted-foreground">Value: {value2}</p>
        </div>

        <div className="w-full space-y-4">
          <h2 className="font-medium">German Locale (de-DE)</h2>
          <PriceInput
            locale="de-DE"
            placeholder="Preis eingeben"
            suffix="€"
            value={value3}
            onChange={setValue3}
          />
          <p className="text-xs text-muted-foreground">Value: {value3}</p>
        </div>

        <Button
          onClick={() => {
            setValue1(null)
            setValue2(null)
            setValue3(null)
          }}
        >
          Reset All
        </Button>

        <div className="font-mono text-xs text-muted-foreground">
          (Press <kbd>d</kbd> to toggle dark mode)
        </div>
      </div>
    </div>
  )
}
