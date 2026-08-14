export class NextResponse extends Response {
  static json(data: unknown, init?: ResponseInit) {
    return Response.json(data, init);
  }
}
export type NextRequest = Request & { nextUrl: URL };
