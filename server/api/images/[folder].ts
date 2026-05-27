export default defineEventHandler(async (event) => {
  const folder = getRouterParam(event, 'folder')
  const config = useRuntimeConfig()

  const cloudName = config.public.cloudinaryCloudName
  const apiKey = config.cloudinaryApiKey
  const apiSecret = config.cloudinaryApiSecret
  const auth = 'Basic ' + Buffer.from(`${apiKey}:${apiSecret}`).toString('base64')

  let allResources: Array<{ public_id: string; secure_url: string; filename: string }> = []
  let nextCursor: string | null = null

  do {
    const body: Record<string, unknown> = {
      expression: `folder:${folder}`,
      max_results: 500,
      sort_by: [{ public_id: 'asc' }]
    }
    if (nextCursor) body.next_cursor = nextCursor

    const response = await $fetch<{
      resources: Array<{ public_id: string; secure_url: string; filename: string }>
      next_cursor?: string
    }>(`https://api.cloudinary.com/v1_1/${cloudName}/resources/search`, {
      method: 'POST',
      headers: { Authorization: auth, 'Content-Type': 'application/json' },
      body
    })

    allResources = allResources.concat(response.resources)
    nextCursor = response.next_cursor || null
  } while (nextCursor)

  return allResources.map((r) => ({
    src: r.secure_url,
    name: r.filename
      .replace(/_[a-z0-9]{6}$/i, '') // quitar sufijo cloudinary
      .replace(/(\d+)$/, '') // quitar números finales
      .replace(/([a-z])([A-Z])/g, '$1 $2') // separar camelCase
      .replace(/[-_]/g, ' ')
      .trim()
  }))
})
