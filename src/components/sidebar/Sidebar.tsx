"use client";

import { useSourceStore } from "@/store/SourceStore";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { FileText, FileImage, Settings2 } from "lucide-react";

const iconMap = {
    pdf: <FileText className="text-red-500 w-4 h-4" />,
    image: <FileImage className="text-green-500 w-4 h-4" />,
};

export default function Sidebar() {
    const { sources, toggleSource, selectAll, deselectAll } = useSourceStore();

    const allSelected = sources.every((s) => s.selected);

    return (
        <div className="w-64 bg-gray-50 border-r p-4 space-y-4">
            <div className="flex items-center justify-between">
                <Settings2 className="w-5 h-5 text-muted-foreground" />
                <Button className="w-full ml-2" size="sm">+ Thêm</Button>
            </div>

            <div className="space-y-2">
                <label className="flex items-center space-x-2 cursor-pointer">
                    <Checkbox
                        checked={allSelected}
                        onCheckedChange={(checked) => {
                            checked ? selectAll() : deselectAll();
                        }}
                    />
                    <span>Chọn mọi nguồn</span>
                </label>

                {sources.map((source) => (
                    <label
                        key={source.id}
                        className="flex items-center justify-between px-2 py-1 rounded hover:bg-muted text-sm cursor-pointer"
                    >
                        <Checkbox
                            checked={source.selected}
                            onCheckedChange={() => toggleSource(source.id)}
                        />
                    </label>
                ))}
            </div>
        </div>
    );
}
