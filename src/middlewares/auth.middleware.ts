
export const requireAuth = async ({ jwt, request }) => {
  const auth = request.headers.get('authorization')
  if (!auth) throw new Error("No token")
  const token = auth.replace('Bearer ', '')
  const payload = await jwt.verify(token)
  if (!payload) throw new Error("Invalid token")
  return payload
}
