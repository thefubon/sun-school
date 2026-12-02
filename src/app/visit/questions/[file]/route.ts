import { join } from 'node:path'
import { arrayBuffer } from 'node:stream/consumers'
import PDFDocument from 'pdfkit'
import { organization } from '@/data/organization'
import { visitTopics } from '@/data/visit-topics'

const ink = '#2c122f'
const muted = '#584c56'
const papers = ['#e2f4e7', '#f1e8fb', '#ffebdc']
const regular = join(process.cwd(), 'src/assets/visit-pdf/Nunito-Regular.ttf')
const bold = join(process.cwd(), 'src/assets/visit-pdf/Nunito-ExtraBold.ttf')
const logo = join(process.cwd(), 'public/assets/logo.png')

export function generateStaticParams() {
  // The six checkboxes have 63 non-empty selections. Render each PDF once at build time.
  let selections: string[][] = [[]]
  for (const { id } of visitTopics) {
    selections = [...selections, ...selections.map(ids => [...ids, id])]
  }
  return selections.slice(1).map(ids => ({ file: ids.join(',') + '.pdf' }))
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params
  const ids = new Set(file.replace(/\.pdf$/, '').split(','))
  const questions = visitTopics.filter(topic => ids.has(topic.id))
  if (!questions.length) return new Response('Выберите хотя бы одну тему.', { status: 400 })

  const doc = new PDFDocument({
    size: 'A4', margin: 0, autoFirstPage: false, font: regular,
    info: { Title: 'Мои вопросы к первой встрече', Author: 'Sun Lilia' },
  })
  doc.registerFont('Body', regular).registerFont('Heading', bold)

  const pageCount = Math.ceil(questions.length / 3)
  const perPage = Math.ceil(questions.length / pageCount)
  for (let page = 0; page < pageCount; page++) {
    doc.addPage()
    const left = 36
    const width = doc.page.width - 2 * left
    doc.image(logo, left, 32, { width: 107 })
    doc.font('Body').fontSize(11).fillColor(muted).text('Дата встречи', 364, 44)
    doc.moveTo(442, 57).lineTo(left + width, 57).strokeColor('#b4a9b3').stroke()

    doc.roundedRect(left, 79, width, 100, 19).fill('#ffe68c')
    doc.font('Heading').fontSize(29).fillColor(ink).text('Мои вопросы', 55, 94)
    doc.font('Body').fontSize(13).text('К первой встрече в детском образовательном центре', 56, 138)
    // A little open notebook, drawn as vectors so it stays sharp in print.
    doc.save().translate(486, 128).rotate(-9)
    doc.roundedRect(-32, -23, 64, 47, 6).fill('#b994da')
    doc.roundedRect(-30, -26, 30, 46, 4).fill('#fff8ef')
    doc.roundedRect(0, -26, 30, 46, 4).fill('#ffffff')
    doc.lineWidth(1.5).strokeColor('#c8b5d4')
    for (const x of [-23, 7]) {
      for (const y of [-12, -4, 4]) doc.moveTo(x, y).lineTo(x + 16, y).stroke()
    }
    doc.restore()

    const start = page * perPage
    const onPage = questions.slice(start, start + perPage)
    const top = 196
    const footerTop = doc.page.height - 84
    const gap = 9
    const height = (footerTop - top - gap * onPage.length) / onPage.length
    onPage.forEach((topic, index) => {
      const y = top + index * (height + gap)
      const textX = left + 18
      doc.roundedRect(left, y, width, height, 16).lineWidth(0.8).strokeColor('#ded9df').stroke()
      doc.roundedRect(textX, y + 12, 25, 25, 9).fill(papers[(start + index) % papers.length])
      doc.font('Heading').fontSize(13).fillColor(ink)
        .text(String(start + index + 1), textX, y + 15, { width: 25, align: 'center' })
        .text(topic.label, textX + 34, y + 15)
      doc.font('Body').fontSize(14).text(topic.question, textX, y + 43, { width: width - 36, lineGap: 1 })
      const notesY = doc.y + 7
      doc.font('Body').fontSize(10).fillColor(muted).text('Ответ и заметки', textX, notesY)
      doc.strokeColor('#d2cbd2').lineWidth(0.65)
      for (let line = notesY + 28; line <= y + height - 12; line += 22) {
        doc.moveTo(textX, line).lineTo(left + width - 18, line).stroke()
      }
    })

    doc.roundedRect(left, footerTop, width, 49, 14).fill('#e2f4e7')
    doc.font('Heading').fontSize(12).fillColor(ink).text(organization.phone, left + 15, footerTop + 7, { link: organization.phoneHref })
    doc.font('Body').fontSize(10).text(organization.address, left + 15, footerTop + 26)
    doc.text('sun-lilia.ru', left + width - 124, footerTop + 17, { width: 107, align: 'right', link: 'https://sun-lilia.ru' })
    doc.fontSize(9).fillColor(muted).text(`${page + 1} / ${pageCount}`, left, footerTop + 56, { width, align: 'right' })
  }
  doc.end()
  return new Response(await arrayBuffer(doc), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="Sun-Lilia-voprosy.pdf"',
      'X-Robots-Tag': 'noindex',
    },
  })
}
