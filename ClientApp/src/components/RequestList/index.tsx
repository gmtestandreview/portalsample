import type { DashboardItemDto } from '../../api/web-api-client';
import NoRequests from './noRequests';
import RequestItem from './requestItem';

const EMPTY_REQUESTS: DashboardItemDto[] = [];

type RequestListProps = Readonly<{
  requests?: DashboardItemDto[];
  isDataLoading: boolean;
  userAcceptedTermsOfUse?: boolean;
}>;

const RequestList = ({
  requests = EMPTY_REQUESTS,
  isDataLoading,
  userAcceptedTermsOfUse,
}: RequestListProps) => {
  const hasVisibleRequests =
    requests.length > 0 && userAcceptedTermsOfUse === true;
  if (hasVisibleRequests) {
    return (
      <ol className='list-unstyled'>
        {requests.map((request) => (
          <RequestItem request={request} key={request.referenceId} />
        ))}
      </ol>
    );
  }

  if (isDataLoading) return null;
  return <NoRequests />;
};

export default RequestList;
