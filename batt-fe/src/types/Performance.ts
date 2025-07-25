export type Performance = {
    id: number;
    title: string;
    venueName: string;
    posterImageUrl: string;
    status: string;
    bookingOpenDate: string;
    performanceStartDate: string;
    performanceEndDate: string;
}

export type TransferPerformance = Performance & {
  transferTicketCount: number;
};
