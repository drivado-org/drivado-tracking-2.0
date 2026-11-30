import { Button } from "@/components/ui/button";
import type { BookingIdData } from "@/types/liveBooking";
import { CarFront, Share2 } from "lucide-react";

interface BookingIdProps {
  booking: BookingIdData;
  // onShare?: () => void;
  tripId: string;
}

const BookingId = ({ booking, tripId }: BookingIdProps) => {
  const { bookingId, vehicleType } = booking;

  const copyToClipboard = async (text: string) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }

    // Fallback for browsers
    const textarea = document.createElement("textarea");

    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    textarea.style.top = "0";

    document.body.appendChild(textarea);

    textarea.focus();
    textarea.select();

    const copied = document.execCommand("copy");

    document.body.removeChild(textarea);

    if (!copied) {
      throw new Error("Clipboard copy failed");
    }

    return true;
  };

  const handleShare = async () => {
    if (!tripId) return;

    const trackingUrl = `https://track.drivado.com/tracking/${tripId}`;

    const copyText = `Drivado - Live Tracking Details
Booking ID: ${bookingId || "N/A"}
Vehicle Type: ${vehicleType || "N/A"}
Track your journey:
${trackingUrl}`;

    // const isMobile = window.matchMedia("(max-width: 767px)").matches;

    try {
      if (navigator.share) {
        await navigator.share({
          title: "Drivado - Live Trip Tracking",
          text: copyText,
        });
        return;
      }

      await copyToClipboard(copyText);
      alert("Trip details copied successfully!");
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return;
      }

      console.error("Unable to share or copy:", error);
      alert("Unable to copy trip details. Please try again.");
    }
  };

  return (
    <div className="flex items-center justify-between border-b border-t border-[#eee9ea] py-2 xs:py-4 md:py-2 mx-4">
      <div className="text-left">
        <h2 className="text-xs xs:text-sm font-semibold leading-5 text-[#111318]">
          {bookingId}
        </h2>

        <div className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1">
          <CarFront className="h-3 w-3 text-slate-500" />

          <span className="text-xs font-medium text-[#62667a]">
            {vehicleType}
          </span>
        </div>
      </div>

      <Button
        type="button"
        aria-label="View live tracking"
        disabled={!tripId}
        onClick={handleShare}
        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#f7f4f5] hover:bg-[#ebe5e7] text-[#111318]"
      >
        <Share2 className="size-4.25" />
      </Button>
    </div>
  );
};

export default BookingId;
