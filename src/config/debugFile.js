import { auth } from "../api/firebase"

export async function debugRoleRequest() {
  const user = auth.currentUser

  if (!user) {
    return {
      ok: false,
      step: "auth",
      message: "No authenticated user",
    }
  }

  let token
  try {
    token = await user.getIdToken(true)
  } catch (err) {
    return {
      ok: false,
      step: "getIdToken",
      error: err.message,
    }
  }

  const debugInfo = {
    tokenExists: !!token,
    tokenPreview: token ? token.slice(0, 25) + "..." : null,
    requestUrl: "https://ianono.my.id/acc/role",
  }

  try {
    const res = await fetch("https://ianono.my.id/acc/role", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })

    const text = await res.text()

    let parsedBody
    try {
      parsedBody = JSON.parse(text)
    } catch {
      parsedBody = text
    }

    return {
      ok: res.ok,
      step: "response",
      status: res.status,
      statusText: res.statusText,
      headers: Object.fromEntries(res.headers.entries()),
      body: parsedBody,
      ...debugInfo,
    }
  } catch (err) {
    return {
      ok: false,
      step: "fetch",
      error: err.message,
      ...debugInfo,
    }
  }
}
