export async function generateImage(
  elementId: string,
  format: 'png' | 'jpg'
): Promise<void> {
  // Dynamically import to avoid SSR issues
  const html2canvas = (await import('html2canvas')).default

  const element = document.getElementById(elementId)
  if (!element) throw new Error('Element not found')

  const canvas = await html2canvas(element, {
    scale:            2,  // 2x for retina quality
    useCORS:          true,
    backgroundColor:  '#ffffff',
    logging:          false,
    windowWidth:      800,
    width:            800,
  })

  const mimeType = format === 'jpg' ? 'image/jpeg' : 'image/png'
  const quality  = format === 'jpg' ? 0.95 : 1.0

  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (!blob) return
      const url  = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href     = url
      link.download = `proposal.${format}`
      link.click()
      URL.revokeObjectURL(url)
      resolve()
    }, mimeType, quality)
  })
}