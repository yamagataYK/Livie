import BuddyDetail from "../BuddyDetail";

export default async function BuddyListingPage({ params }: PageProps<"/buddy/[id]">) {
    const { id } = await params;
    return <BuddyDetail id={id} />;
}
