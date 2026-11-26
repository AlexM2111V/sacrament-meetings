import type { Metadata } from "next";
import { Suspense } from "react";
import { requireLeaderPage } from "@/auth";
import MeetingFormSkeleton from "@/components/MeetingFormSkeleton";
import CreateMeetingForm from "./create-meeting-form";

export const metadata: Metadata = { title: "Create Meeting" };

/** Reads the session, so it renders behind the Suspense boundary below. */
async function LeaderOnlyForm() {
  await requireLeaderPage("/meetings/new");
  return <CreateMeetingForm />;
}

export default function NewMeetingPage() {
  return (
    <>
      <h1 className="text-center text-2xl font-semibold">Create Meeting</h1>
      <Suspense fallback={<MeetingFormSkeleton label="Loading form…" />}>
        <LeaderOnlyForm />
      </Suspense>
    </>
  );
}
