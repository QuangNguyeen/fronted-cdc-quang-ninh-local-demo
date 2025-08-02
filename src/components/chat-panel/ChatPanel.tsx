"use client"
import { useSourceStore } from "@/store/SourceStore";
import { Button } from "@/components/ui/button";
import { Power } from "lucide-react";

export default function ChatPanel() {
    const sources = useSourceStore((state) => state.sources);
    const selectedCount = sources.filter((s) => s.selected).length;

    return (
        <div className="flex-1 flex flex-col items-center justify-center">
            <div className="flex flex-col items-center justify-center text-muted-foreground space-y-2">
                <div className="bg-purple-100 p-3 rounded-full">
                    <Power className="text-purple-500 w-6 h-6" />
                </div>
                <p className="text-sm">Thêm nguồn để bắt đầu</p>
            </div>

            <div className="absolute bottom-4 left-0 right-0 px-6">
                <div className="flex items-center border rounded px-4 py-2 bg-white shadow-sm">
                    <input
                        className="flex-1 outline-none text-sm"
                        placeholder="Bắt đầu nhập ..."
                    />
                    <Button variant="ghost" size="sm" className="ml-2 text-muted-foreground">
                        {selectedCount} nguồn đã chọn
                    </Button>
                </div>
            </div>
        </div>
    );
}
