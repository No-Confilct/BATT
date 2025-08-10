import apiClient from "../axios";
import type { Transfer } from "../../types/Transfer";

export interface TransfersResponse {
  transfers: Transfer[];
  pageInfo?: {
    totalPages: number;
    totalElements?: number;
    currentPage?: number;
    size?: number;
  };
}

export async function fetchTransfersByPerformance(
  performanceId: string,
  page: number,
  size: number,
): Promise<TransfersResponse> {
  const response = await apiClient.get("/api/v1/transfers", {
    params: { performanceId, page, size },
  });
  return response.data as TransfersResponse;
}

interface SSEHandlers {
  onOpen?: (this: EventSource, ev: Event) => any;
  onUpdate?: (transfer: Transfer) => void;
  onError?: (this: EventSource, ev: Event) => any;
}

export function openTransfersSSE(
  performanceId: string,
  handlers: SSEHandlers = {},
): EventSource {
  const baseURL = (apiClient.defaults.baseURL || "").replace(/\/$/, "");
  const url = `${baseURL}/api/v1/transfers/subscribe?performanceId=${encodeURIComponent(
    performanceId,
  )}`;
  const es = new EventSource(url);

  if (handlers.onOpen) es.onopen = handlers.onOpen;
  if (handlers.onError) es.onerror = handlers.onError;

  es.addEventListener("update", (event: MessageEvent) => {
    try {
      const payload: Transfer = JSON.parse(event.data);
      handlers.onUpdate?.(payload);
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error("SSE update parse error", e);
    }
  });

  return es;
}

export interface BidRequest {
  coin: number;
}

export async function createBid(
  transferId: number,
  bidData: BidRequest,
): Promise<void> {
  await apiClient.post(`/api/v1/transfers/${transferId}/bids`, bidData);
}
