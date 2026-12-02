import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";
import { toast } from "sonner";
import api from "../lib/api";

const CalorieEntry = ({ triggerClassName, setCalorieEntries }) => {
  const [entryValue, setEntryValue] = useState(1);
  const [foodName, setFoodName] = useState("")

  const handleAddEntry = async () => {
    const res = await api.post("/calorie-entries", {
      calories: entryValue,
      foodName,
    });

    if (res.status === 200) {
      toast.success("Added entry!");
      setCalorieEntries((old) => old.concat(res.data.calorieEntry));
    } else {
      toast.error("Couldn't add entry. Please try again later.");
    }
  };

  return (
    <Dialog>
      <DialogTrigger className={triggerClassName} asChild>
        <Button className="w-full">
          <Plus />
          Add Entry
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Entry</DialogTitle>
        </DialogHeader>

        <Input
          type="text"
          placeholder="Food Name"
          className="text-center"
          onChange={(e) => setFoodName(e.target.value)}
        ></Input>

        <Input
          type="number"
          min={1}
          max={10000}
          className="text-center"
          onChange={(e) => setEntryValue(e.target.value)}
        ></Input>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button type="submit" onClick={handleAddEntry}>
              Add
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CalorieEntry;
