import { ContactForm } from './Form'

// Server wrapper: RenderBlocks passes function props (renderLink, ...) that client components cannot receive.
export function ContactFormComponent({ successMessage, submitLabel }: { successMessage?: string | null; submitLabel?: string | null }) {
  return <ContactForm successMessage={successMessage} submitLabel={submitLabel} />
}
