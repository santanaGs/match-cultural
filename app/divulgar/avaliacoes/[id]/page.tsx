"use client";

import { useParams } from "next/navigation";
import { ReviewsView } from "@/components/reviews-view";

export default function AvaliacoesEventoPage() {
  const { id } = useParams<{ id: string }>();
  return <ReviewsView eventId={id} />;
}
