export class LinkResponseDto {
  id: string;
  originalUrl: string;
  shortUrl: string;
  shortCode: string;
  clicks: number;
  createdAt: Date;
}

export class PaginatedLinksResponseDto {
  links: LinkResponseDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
