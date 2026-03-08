export function ok(data: unknown, init: ResponseInit = {}) {
  return Response.json(data, { status: 200, ...init });
}

export function created(data: unknown) {
  return Response.json(data, { status: 201 });
}

export function badRequest(message: string) {
  return Response.json({ error: message }, { status: 400 });
}

export function unauthorized(message = 'Unauthorized') {
  return Response.json({ error: message }, { status: 401 });
}
