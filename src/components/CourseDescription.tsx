import Markdown from 'react-markdown'
import { Button } from '@/components/ui/Button'

export default function CourseDescription({ text, checkoutPath }: { text: string; checkoutPath: string }) {
  return (
    <section className="space-y-4 break-words leading-relaxed text-ink-80 [&_strong]:text-neft [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5">
      <Markdown
        skipHtml
        components={{
          h1: ({ children }) => <h2 className="font-serif text-3xl leading-tight text-neft">{children}</h2>,
          h2: ({ children }) => <h3 className="pt-6 font-serif text-2xl text-neft">{children}</h3>,
          h3: ({ children }) => <h4 className="pt-3 font-serif text-xl text-neft">{children}</h4>,
          a: ({ href, children }) =>
            href === checkoutPath ? (
              <Button to={checkoutPath} className="mt-2">{children}</Button>
            ) : (
              <a href={href} className="text-ocean underline underline-offset-4">{children}</a>
            ),
        }}
      >
        {text}
      </Markdown>
    </section>
  )
}
