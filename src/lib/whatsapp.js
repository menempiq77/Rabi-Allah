export const WHATSAPP_NUMBER = '201158967213'
export const WHATSAPP_DISPLAY = '+20 115 896 7213'

const GENERAL_MESSAGE =
  'Assalamu Alaikum, I have a question about Rabi Allah.'
const GENERAL_MESSAGE_AR =
  'السلام عليكم، عندي سؤال عن ربي الله.'

export function whatsappMessage(courseTitle, lang = 'en') {
  if (lang === 'ar') {
    if (!courseTitle) return GENERAL_MESSAGE_AR
    return `السلام عليكم، عندي سؤال عن: ${courseTitle}. هل يمكن أن تعطوني مزيدًا من التفاصيل؟`
  }
  if (!courseTitle) return GENERAL_MESSAGE
  return `Assalamu Alaikum, I have a question about: ${courseTitle}. Please could you give me more details?`
}

export function whatsappUrl(courseTitle, lang = 'en') {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage(courseTitle, lang))}`
}
