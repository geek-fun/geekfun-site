import { icons } from '@iconify-json/simple-icons'

declare const data: string
export { data }

// Only ship the Ollama mark to the browser.
export default {
  load: () => icons.icons.ollama.body,
}
