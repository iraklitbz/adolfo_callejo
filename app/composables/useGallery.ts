export const useGallery = (folder: string) => {
  return useFetch<Array<{ src: string; name: string }>>(`/api/images/${folder}`)
}
