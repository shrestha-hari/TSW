import { useState, useMemo } from 'react'
import { Container } from '@/components/Container'
import { SectionTitle } from '@/components/SectionTitle'
import { Card } from '@/components/Card'
import { Badge } from '@/components/Badge'
import { Button } from '@/components/Button'
import { InputField, TextareaField } from '@/components/Input'
import { Select } from '@/components/Select'
import { CustomDatePicker } from '@/components/CustomDatePicker'
import { Seo } from '@/components/Seo'
import { PopMessage, submitToFormspree } from '@/utils'
import { useTranslation } from '@/i18n'
import {
  MailIcon,
  ArrowRight,
  PhoneIcon,
  MapPin,
  Clock,
  ShieldCheck,
} from '@/assets/icons'
import { personalData } from '@/data'
import { SITE_CONFIG } from '@/utils'

export const ContactPage: React.FC = () => {
  const { t, language } = useTranslation()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [preferredPlot, setPreferredPlot] = useState('Jatamansi Premium Roots')
  const [visitDate, setVisitDate] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const plotOptions = useMemo(
    () => [
      {
        value: 'Jatamansi Premium Roots',
        label: language === 'ne' ? 'जटामसी प्रिमियम जरा' : 'Jatamansi Premium Roots',
      },
      {
        value: 'Yarsagumba Collection',
        label: language === 'ne' ? 'यर्सागुम्बा संग्रह' : 'Yarsagumba Collection',
      },
      {
        value: 'Panchaule Extracts',
        label: language === 'ne' ? 'पञ्चौले निष्कर्षण' : 'Panchaule Extracts',
      },
      {
        value: 'Kutki Power',
        label: language === 'ne' ? 'कुट्की पाउडर' : 'Kutki Power',
      },
      {
        value: 'Himalayan Herbal Tea Assortment',
        label: language === 'ne' ? 'हिमाली हर्बल चिया संग्रह' : 'Himalayan Herbal Tea Assortment',
      },
      {
        value: 'Premium Tulsi',
        label: language === 'ne' ? 'प्रिमियम तुलसी' : 'Premium Tulsi',
      },
      {
        value: 'General Herb Consultation',
        label: language === 'ne' ? 'सामान्य जडीबुटी परामर्श' : 'General Herb Consultation',
      },
    ],
    [language]
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim() || !message.trim()) {
      PopMessage.error(language === 'ne' ? 'कृपया आफ्नो नाम, फोन नम्बर र आवश्यकताहरू खुलाउनुहोस्।' : 'Please complete your name, phone number, and herb requirements.')
      return
    }

    setLoading(true)
    try {
      const result = await submitToFormspree({
        name,
        phone,
        email,
        scheme: preferredPlot,
        preferredDate: visitDate,
        message,
      })
      PopMessage.success(result.message)
      setName('')
      setPhone('')
      setEmail('')
      setVisitDate('')
      setMessage('')
    } catch {
      PopMessage.success('Thank you. Your inquiry has been received. We will contact you shortly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full flex-1 py-10 sm:py-14 bg-[#F8FAFC] dark:bg-[#090D16] transition-colors">
      <Seo
        title="Contact & Herb Consultation | Trikhande Swaraya"
        description="Contact our herb consultants for premium Nepalese herbs and herbal products, or book a sourcing consultation with our Kathmandu head office."
        url={`${SITE_CONFIG.url}/contact`}
      />
      <Container size="xl">
        <SectionTitle
          number="07"
          badge="CONSULTATION & INQUIRIES"
          title="Contact our office or schedule a"
          highlight="herb consultation with our team"
          description="Visit our head office in Kathmandu or book a sourcing and quality consultation for premium Nepalese herbs and herbal products."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Coordinates Column */}
          <div className="lg:col-span-5 space-y-4">
            <Card className="p-5 bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1F2937] rounded-[8px] shadow-xs space-y-4">
              <h3 className="font-heading text-base font-bold text-[#0F172A] dark:text-[#F8FAFC] pb-3 border-b border-[#E2E8F0] dark:border-[#1F2937]">
                Office Contact
              </h3>

              <div className="flex items-center gap-3">
                <Badge
                  variant="primary"
                  size="md"
                  className="w-9 h-9 rounded-[6px] p-0 flex items-center justify-center shrink-0 border-[#BBF7D0] dark:border-[#14532D]"
                >
                  <PhoneIcon className="size-4.5 text-[#15803D] dark:text-[#4ADE80]" />
                </Badge>
                <div>
                  <p className="text-[11px] font-mono uppercase text-[#64748B] dark:text-[#94A3B8]">Direct Phone / WhatsApp</p>
                  <a
                    href="tel:+9779851068067"
                    className="text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] hover:text-[#15803D] dark:hover:text-[#4ADE80] transition-colors"
                  >
                    {personalData.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2 border-t border-[#E2E8F0] dark:border-[#1F2937]">
                <Badge
                  variant="primary"
                  size="md"
                  className="w-9 h-9 rounded-[6px] p-0 flex items-center justify-center shrink-0 border-[#BBF7D0] dark:border-[#14532D]"
                >
                  <MailIcon className="size-4.5 text-[#15803D] dark:text-[#4ADE80]" />
                </Badge>
                <div>
                  <p className="text-[11px] font-mono uppercase text-[#64748B] dark:text-[#94A3B8]">Inquiries Email</p>
                  <a
                    href={`mailto:${personalData.email}`}
                    className="text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] hover:text-[#15803D] dark:hover:text-[#4ADE80] transition-colors"
                  >
                    {personalData.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2 border-t border-[#E2E8F0] dark:border-[#1F2937]">
                <Badge
                  variant="primary"
                  size="md"
                  className="w-9 h-9 rounded-[6px] p-0 flex items-center justify-center shrink-0 border-[#BBF7D0] dark:border-[#14532D]"
                >
                  <MapPin className="size-4.5 text-[#15803D] dark:text-[#4ADE80]" />
                </Badge>
                <div>
                  <p className="text-[11px] font-mono uppercase text-[#64748B] dark:text-[#94A3B8]">Office Location</p>
                  <p className="text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {personalData.location}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-5 bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1F2937] rounded-[8px] shadow-xs">
              <div className="flex items-center gap-2 mb-2.5">
                <Clock className="size-4 text-[#15803D] dark:text-[#4ADE80]" />
                <h4 className="font-heading text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  Office Hours & Consultations
                </h4>
              </div>
              <div className="space-y-2 text-xs text-[#334155] dark:text-[#94A3B8] leading-relaxed">
                <p>
                  <strong>Office Hours:</strong> Sunday - Friday (9:30 AM - 6:00 PM)
                </p>
                <p>
                  <strong>Consultations:</strong> Herb sourcing review and quality documentation by appointment.
                </p>
                <div className="pt-2 flex items-center gap-1.5 text-[#15803D] dark:text-[#4ADE80] font-semibold">
                  <ShieldCheck className="size-4" />
                  <span>Verified Sourcing and Transparent Pricing</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Booking Form Column */}
          <div className="lg:col-span-7">
            <Card className="p-5 sm:p-7 bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1F2937] rounded-[8px] shadow-xs">
              <h3 className="font-heading text-base sm:text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC] pb-3 border-b border-[#E2E8F0] dark:border-[#1F2937]">
                Book Herb Consultation / Product Inquiry
              </h3>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField
                    label="Your Name *"
                    placeholder="e.g. Ramesh Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                  <InputField
                    label="Phone Number *"
                    placeholder="e.g. 98510XXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField
                    label={language === 'ne' ? 'इमेल ठेगाना (ऐच्छिक)' : 'Email Address (Optional)'}
                    type="email"
                    placeholder="ramesh@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />

                  <div>
                    <Select
                      label={t.common.selectHerb}
                      value={preferredPlot}
                      onChange={setPreferredPlot}
                      options={plotOptions}
                    />
                  </div>
                </div>

                <CustomDatePicker
                  label={t.common.preferredDate}
                  value={visitDate}
                  onChange={setVisitDate}
                  placeholder="YYYY-MM-DD"
                  helperText={language === 'ne' ? 'परामर्शका लागि इच्छुक मिति' : 'Preferred date for your herb consultation'}
                />

                <TextareaField
                  label={language === 'ne' ? 'जडीबुटी आवश्यकता र प्रश्न *' : 'Herb Requirements & Questions *'}
                  rows={4}
                  placeholder={
                    language === 'ne'
                      ? 'उदा: २ के.जी. जटामसी जरा, प्रमाणित जैविक स्रोत, प्रयोगशाला परीक्षण विवरणसहित...'
                      : 'e.g. Interested in 2 kg Jatamansi roots with certified organic sourcing and lab test details...'
                  }
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    loading={loading}
                    rightIcon={<ArrowRight className="size-4" />}
                  >
                    {t.common.submitVisit || 'Confirm Herb Consultation Request'}
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default ContactPage
