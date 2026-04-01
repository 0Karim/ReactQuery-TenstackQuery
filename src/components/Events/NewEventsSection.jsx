import LoadingIndicator from '../UI/LoadingIndicator.jsx';
import ErrorBlock from '../UI/ErrorBlock.jsx';
import EventItem from './EventItem.jsx';
import { useQuery } from '@tanstack/react-query';
import { fetchEvents } from '../../util/http.js';

export default function NewEventsSection() {

  const {data, isPending, isError, error} = useQuery({
    queryKey: ['events'],
    queryFn: fetchEvents,
    staleTime: 5000, // data is considered fresh for 5 seconds, so it won't refetch if we navigate away and back within that time
    gcTime: 1000, // data will be garbage collected after 10 seconds of being unused, so it will refetch if we navigate away and back after that time
  })

  let content;

  if (isPending) {
    content = <LoadingIndicator />;
  }

  if (isError) {
    content = (
      <ErrorBlock title="An error occurred" message={error.info?.message|| "Failed to fetch events"}  />
    );
  }

  if (data) {
    content = (
      <ul className="events-list">
        {data.map((event) => (
          <li key={event.id}>
            <EventItem event={event} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <section className="content-section" id="new-events-section">
      <header>
        <h2>Recently added events</h2>
      </header>
      {content}
    </section>
  );
}
