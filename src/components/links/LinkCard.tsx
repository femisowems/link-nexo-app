import { LinkItem } from "@/types";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ExternalLink, Globe, Link as LinkIcon, AlertCircle, Eye, EyeOff, Trash2, CopyPlus, Clock, Tag } from "lucide-react";
import { InlineEdit } from "@/components/ui/InlineEdit";
import { useState, useTransition } from "react";
import { updateLink } from "@/app/actions";
import { IconSelectorModal, AVAILABLE_ICONS } from "./IconSelectorModal";
import { AnimatePresence } from "framer-motion";

interface LinkCardProps {
    link: LinkItem;
    priority?: boolean;
    editable?: boolean;
    dragHandle?: React.ReactNode;
    onToggleVisibility?: (id: string) => void;
    onDelete?: (id: string) => void;
    onDuplicate?: (id: string) => void;
    autoFocusTitle?: boolean;
}

export function LinkCard({ link, editable = false, dragHandle, onToggleVisibility, onDelete, onDuplicate, autoFocusTitle = false }: LinkCardProps) {
    const [localIconId, setLocalIconId] = useState<string>(link.icon || "website");
    const IconRecord = AVAILABLE_ICONS.find(i => i.id === localIconId);
    const Icon = IconRecord ? IconRecord.icon : Globe;
    const isVisible = link.visible !== false; // Default to true
    const [title, setTitle] = useState(link.title);
    const [subtitle, setSubtitle] = useState(link.subtitle || "");
    const [href, setHref] = useState(link.href);
    const [badge, setBadge] = useState(link.badge === "NEW" ? "NEW" : "");
    const [error, setError] = useState<string | null>(null);
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [, startTransition] = useTransition();
    const [isIconModalOpen, setIsIconModalOpen] = useState(false);

    const formatForInput = (d: Date | null | undefined) => {
        if (!d) return "";
        const date = new Date(d);
        // adjust for local timezone to render correctly in datetime-local
        return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    };

    const [startDate, setStartDate] = useState<string>(formatForInput(link.startDate));
    const [endDate, setEndDate] = useState<string>(formatForInput(link.endDate));
    const [isScheduling, setIsScheduling] = useState<boolean>(!!link.startDate || !!link.endDate);

    const handleDateSave = (field: "startDate" | "endDate", value: string, setter: (val: string) => void) => {
        setter(value);
        startTransition(async () => {
            try {
                await updateLink(link.id, { [field]: value ? new Date(value) : null });
            } catch (err) {
                console.error("Failed to save date", err);
            }
        });
    };

    const handleSave = (field: string, value: string, setter: (val: string) => void) => {
        if (field === "url") {
            try {
                new URL(value); // Basic validation
                setError(null);
            } catch {
                setError("Invalid URL");
                return;
            }
        }

        // Optimistic update
        setter(value);

        startTransition(async () => {
            try {
                const dbField = field === "url" ? "href" : field;
                await updateLink(link.id, { [dbField]: value });
            } catch (err) {
                console.error("Failed to save", err);
            }
        });
    };

    // We use a div instead of motion.a to avoid nesting interactive elements (input inside a),
    // and programmatically handle the click for navigation if not editing.
    // This is a trade-off for the inline editing requirement without a separate page.
    const handleCardClick = () => {
        // If we are clicking an input, do nothing (stopPropagation is handled in InlineEdit)
        // If we are strictly clicking the card background:
        if (!editable) { // Only navigate if not in editable mode
            if (!link.openInNewTab) {
                window.location.href = href;
            } else {
                window.open(href, "_blank", "noopener,noreferrer");
            }
        }
    };

    return (
        <motion.div
            onClick={handleCardClick}
            className={cn(
                "group relative flex flex-col w-full p-4 rounded-2xl transition-all outline-none cursor-pointer", // removed mb-3 as it's now in wrapper
                "bg-card text-card-foreground border border-border shadow-sm hover:shadow-md hover:border-black/50 hover:bg-muted/30",
                editable && "pl-10", // Make space for drag handle
                !isVisible && editable && "opacity-50 grayscale" // Dim if hidden
            )}
            whileHover={{ y: -2, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            layout
        >
            {dragHandle}

            {/* Actions (Editable Mode Only) */}
            {editable && (
                <div className="absolute right-2 top-2 flex flex-col items-center gap-1 z-20">
                    {/* Visibility Toggle */}
                    {onToggleVisibility && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onToggleVisibility(link.id);
                            }}
                            className="p-1.5 rounded-full hover:bg-black/10 text-muted-foreground hover:text-foreground transition-colors"
                            aria-label={isVisible ? "Hide link" : "Show link"}
                        >
                            {isVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                        </button>
                    )}

                    {/* Duplicate Button */}
                    {onDuplicate && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onDuplicate(link.id);
                            }}
                            className="p-1.5 rounded-full hover:bg-black/10 text-muted-foreground hover:text-foreground transition-colors"
                            aria-label="Duplicate link"
                            title="Duplicate"
                        >
                            <CopyPlus className="w-4 h-4" />
                        </button>
                    )}

                    {/* Delete Toggle */}
                    {onDelete && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                if (confirmDelete) {
                                    onDelete(link.id);
                                } else {
                                    setConfirmDelete(true);
                                }
                            }}
                            onBlur={() => setTimeout(() => setConfirmDelete(false), 200)}
                            className={cn(
                                "p-1.5 rounded-full transition-colors flex items-center gap-1",
                                confirmDelete
                                    ? "bg-red-500 text-white hover:bg-red-600 px-2"
                                    : "hover:bg-red-50 text-muted-foreground hover:text-red-500"
                            )}
                            aria-label={confirmDelete ? "Confirm delete" : "Delete link"}
                        >
                            {confirmDelete ? (
                                <>
                                    <span className="text-[10px] font-bold uppercase leading-none">Confirm</span>
                                </>
                            ) : (
                                <Trash2 className="w-4 h-4" />
                            )}
                        </button>
                    )}
                </div>
            )}

            <div className="flex items-center w-full">
                {/* Icon Section */}
                {Icon && (
                    <button
                        onClick={(e) => {
                            if (editable) {
                                e.stopPropagation();
                                setIsIconModalOpen(true);
                            }
                        }}
                        disabled={!editable}
                        className={cn(
                            "flex-shrink-0 mr-4 p-2 rounded-xl transition-all outline-none",
                            "bg-muted text-foreground",
                            editable ? "hover:scale-105 hover:ring-2 hover:ring-primary/40 cursor-pointer" : "cursor-default"
                        )}
                        title={editable ? "Change Icon" : undefined}
                    >
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </button>
                )}

                {/* Content Section */}
                <div className="flex-grow min-w-0 flex flex-col items-start text-left">
                    <div className="font-semibold text-base sm:text-lg leading-tight w-full pr-8 text-foreground">
                        <InlineEdit
                            value={title}
                            onSave={(val) => handleSave("title", val, setTitle)}
                            label="Link Title"
                            className="hover:underline decoration-dashed decoration-1 underline-offset-4"
                            disabled={!editable}
                            autoFocus={autoFocusTitle && editable}
                        />
                    </div>

                    <div className="text-xs sm:text-sm mt-0.5 w-full opacity-90 pr-8 text-muted-foreground">
                        <InlineEdit
                            value={subtitle}
                            onSave={(val) => handleSave("subtitle", val, setSubtitle)}
                            label="Link Subtitle"
                            className="min-h-[1.5em] block w-full hover:underline decoration-dashed decoration-1 underline-offset-4" // ensure clickable area if empty
                            disabled={!editable}
                        />
                    </div>
                </div>

                {/* Right Action / Chevron - Only show if NOT editable, to avoid clutter */}
                {!editable && (
                    <div className={cn(
                        "ml-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-[-10px] group-hover:translate-x-0 absolute right-4 top-4"
                    )}>
                        <ExternalLink className="w-4 h-4 text-muted-foreground" />
                    </div>
                )}
            </div>

            {/* URL Display/Edit (Visible only when editable) */}
            {editable && (
                <div className="mt-3 flex flex-col gap-3 border-t border-border/20 pt-3 w-full"
                    onClick={() => { }} // Stop navigation when interacting with URL area
                >
                    <div className="flex flex-col sm:flex-row gap-3 w-full items-start sm:items-center sm:flex-wrap">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground/70 group-hover:text-muted-foreground transition-colors flex-1 w-full min-w-[200px]">
                            <LinkIcon className="w-3 h-3 flex-shrink-0" />
                            <div className="flex-1 w-full min-w-0">
                                <InlineEdit
                                    value={href}
                                    onSave={(val) => handleSave("url", val, setHref)}
                                    label="Link URL"
                                    className={cn("font-mono hover:text-foreground hover:underline decoration-dashed w-full block", error && "text-red-500 decoration-red-500")}
                                    inputClassName={cn("font-mono text-xs w-full", error && "border-red-500 focus:ring-red-500")}
                                    disabled={!editable}
                                />
                            </div>
                            {error && (
                                <div className="flex items-center gap-1 text-red-500 text-[10px] uppercase font-bold animate-in fade-in">
                                    <AlertCircle className="w-3 h-3" />
                                    {error}
                                </div>
                            )}
                        </div>

                            <div className="flex items-center gap-2 w-full sm:w-auto flex-shrink-0 text-xs bg-muted/30 sm:bg-transparent p-2 sm:p-0 rounded-lg sm:rounded-none ml-0 sm:ml-2">
                                <Tag className="w-3 h-3 text-muted-foreground hidden sm:block" />
                                <span className="text-muted-foreground font-medium">New Badge:</span>
                                <div className="flex bg-muted rounded-md p-0.5 border border-border">
                                    <button
                                        onClick={(e) => { e.stopPropagation(); handleSave("badge", "NEW", setBadge); }}
                                        className={cn("px-2.5 py-1 text-xs font-semibold rounded-sm transition-all", badge === "NEW" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground")}
                                    >
                                        ON
                                    </button>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); handleSave("badge", "", setBadge); }}
                                        className={cn("px-2.5 py-1 text-xs font-semibold rounded-sm transition-all", badge !== "NEW" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground")}
                                    >
                                        OFF
                                    </button>
                                </div>
                            </div>
                        {/* Link Scheduling */}
                        <div className="flex items-center gap-2 w-full sm:w-auto flex-shrink-0 text-xs bg-muted/30 sm:bg-transparent p-2 sm:p-0 rounded-lg sm:rounded-none ml-0 sm:ml-2">
                            <Clock className="w-3 h-3 text-muted-foreground hidden sm:block" />
                            <span className="text-muted-foreground font-medium">Schedule:</span>
                            <div className="flex bg-muted rounded-md p-0.5 border border-border">
                                <button
                                    onClick={(e) => { e.stopPropagation(); setIsScheduling(true); }}
                                    className={cn("px-2.5 py-1 text-xs font-semibold rounded-sm transition-all", isScheduling ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground")}
                                >
                                    ON
                                </button>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setIsScheduling(false);
                                        if (startDate || endDate) {
                                            setStartDate("");
                                            setEndDate("");
                                            startTransition(async () => {
                                                try {
                                                    await updateLink(link.id, { startDate: null, endDate: null });
                                                } catch (err) {
                                                    console.error("Failed to clear dates", err);
                                                }
                                            });
                                        }
                                    }}
                                    className={cn("px-2.5 py-1 text-xs font-semibold rounded-sm transition-all", !isScheduling ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground")}
                                >
                                    OFF
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Scheduled Dates Row */}
                    {isScheduling && (
                        <div className="flex flex-wrap gap-2 w-full animate-in fade-in slide-in-from-top-2 duration-300 mt-2">
                            <div className="flex-[1_1_200px] min-w-[200px] bg-card rounded-xl p-2.5 border-[1.5px] border-border/40 shadow-sm flex flex-col justify-center">
                                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1 block">Start Date & Time</label>
                                <input
                                    type="datetime-local"
                                    value={startDate}
                                    min={formatForInput(new Date())}
                                    onChange={(e) => handleDateSave("startDate", e.target.value, setStartDate)}
                                    className="bg-transparent text-xs text-foreground font-medium border-none focus:ring-0 outline-none p-0 w-full"
                                />
                            </div>
                            <div className="flex-[1_1_200px] min-w-[200px] bg-card rounded-xl p-2.5 border-[1.5px] border-border/40 shadow-sm flex flex-col justify-center">
                                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1 block">End Date & Time</label>
                                <input
                                    type="datetime-local"
                                    value={endDate}
                                    min={formatForInput(new Date())}
                                    onChange={(e) => handleDateSave("endDate", e.target.value, setEndDate)}
                                    className="bg-transparent text-xs text-foreground font-medium border-none focus:ring-0 outline-none p-0 w-full"
                                />
                            </div>
                        </div>
                    )}

                </div>
            )}

            {/* Badge or Schedule Status */}
            {(badge === "NEW" || link.startDate || link.endDate) && (
                <div className="absolute -top-2 -right-2 transform rotate-3 pointer-events-none">
                    <span className={cn(
                        "px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full shadow-sm border",
                        badge === "NEW" ? "bg-blue-500 text-white border-blue-600" :
                            (link.startDate && new Date(link.startDate) > new Date()) ? "bg-slate-500 text-white border-slate-600 rotate-0" :
                                (link.endDate && new Date(link.endDate) < new Date()) ? "bg-stone-500 text-white border-stone-600 rotate-0" :
                                    "bg-green-500 text-white border-green-600 rotate-0"
                    )}>
                        {badge === "NEW" ? "NEW" :
                            (link.startDate && new Date(link.startDate) > new Date()) ? "SCHEDULED" :
                                (link.endDate && new Date(link.endDate) < new Date()) ? "EXPIRED" :
                                    "ACTIVE"
                        }
                    </span>
                </div>
            )}

            <AnimatePresence>
                {isIconModalOpen && (
                    <IconSelectorModal
                        currentIconId={localIconId}
                        onSelect={(id) => {
                            handleSave("icon", id, setLocalIconId);
                        }}
                        onClose={() => setIsIconModalOpen(false)}
                    />
                )}
            </AnimatePresence>
        </motion.div>
    );
}
