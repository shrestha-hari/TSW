import { useState, useMemo } from 'react'
import {
  Container,
  Card,
  Button,
  Badge,
  InputField,
  Select,
  Seo,
} from '@/components'
import { RotateCcw, ShieldCheck } from '@/assets/icons'
import { SITE_CONFIG } from '@/utils'
import { useTranslation } from '@/i18n'

const GRAMS_PER_UNIT: Record<string, number> = {
  gram: 1,
  kilogram: 1000,
  tola: 11.6638,
  dharni: 2390,
  viss: 1630,
}

export const UtilitiesPage: React.FC = () => {
  const { t, language } = useTranslation()
  const [activeTab, setActiveTab] = useState<'converter' | 'emi' | 'yield'>('converter')

  // Weight Converter State
  const [amount, setAmount] = useState<string>('1')
  const [unit, setUnit] = useState<string>('kilogram')

  // Bulk Purchase EMI State
  const [orderValue, setOrderValue] = useState<string>('120000')
  const [downPayment, setDownPayment] = useState<string>('20000')
  const [interestRate, setInterestRate] = useState<string>('9.5')
  const [tenureYears, setTenureYears] = useState<string>('2')

  // Drying Yield State
  const [freshWeight, setFreshWeight] = useState<string>('10')
  const [moistureContent, setMoistureContent] = useState<string>('65')
  const [retention, setRetention] = useState<string>('95')

  const unitOptions = useMemo(
    () => [
      { value: 'gram', label: t.calculator.gram },
      { value: 'kilogram', label: t.calculator.kilogram },
      { value: 'tola', label: t.calculator.tola },
      { value: 'dharni', label: t.calculator.dharni },
      { value: 'viss', label: t.calculator.viss },
    ],
    [t]
  )

  const conversion = useMemo(() => {
    const value = parseFloat(amount) || 0
    const grams = value * (GRAMS_PER_UNIT[unit] ?? 1)
    return {
      gram: grams,
      kilogram: grams / 1000,
      tola: grams / GRAMS_PER_UNIT.tola,
      dharni: grams / GRAMS_PER_UNIT.dharni,
      viss: grams / GRAMS_PER_UNIT.viss,
    }
  }, [amount, unit])

  const emiCalculation = useMemo(() => {
    const total = parseFloat(orderValue) || 0
    const down = parseFloat(downPayment) || 0
    const principal = Math.max(0, total - down)
    const annualRate = parseFloat(interestRate) || 0
    const years = parseFloat(tenureYears) || 0

    if (principal <= 0 || annualRate <= 0 || years <= 0) {
      return { principal, emi: 0, totalInterest: 0, totalPayment: 0 }
    }

    const r = annualRate / 12 / 100
    const n = years * 12
    const emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    const totalPayment = emi * n

    return {
      principal: Math.round(principal),
      emi: Math.round(emi),
      totalInterest: Math.round(totalPayment - principal),
      totalPayment: Math.round(totalPayment),
    }
  }, [orderValue, downPayment, interestRate, tenureYears])

  const yieldCalculation = useMemo(() => {
    const fresh = Math.max(0, parseFloat(freshWeight) || 0)
    const moisture = Math.min(100, Math.max(0, parseFloat(moistureContent) || 0))
    const retain = Math.min(100, Math.max(0, parseFloat(retention) || 0))
    const dryWeight = fresh * ((100 - moisture) / 100) * (retain / 100)
    const yieldPercent = fresh > 0 ? (dryWeight / fresh) * 100 : 0
    return { dryWeight, yieldPercent }
  }, [freshWeight, moistureContent, retention])

  const formatNpr = (val: number) => new Intl.NumberFormat('en-IN').format(val)
  const formatNum = (val: number) =>
    new Intl.NumberFormat('en-IN', { maximumFractionDigits: 3 }).format(val)

  return (
    <div className="w-full flex-1 py-10 sm:py-14 bg-[#F8FAFC] dark:bg-[#090D16] transition-colors">
      <Seo
        title="Herb Weight Converter, Value & Drying Tools | Trikhande Swaraya"
        description="Convert herb weights between grams, kilograms, tola, dharni and viss. Estimate herb order value, bulk purchase EMI, and drying yield in Nepal."
        url={`${SITE_CONFIG.url}/utilities`}
      />

      <Container size="xl">
        {/* Header */}
        <div className="max-w-3xl mb-8">
          <Badge variant="primary" size="sm" className="mb-2.5 font-mono text-xs font-semibold rounded-[4px] px-2 py-0.5">
            {t.calculator.badge}
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-[#F8FAFC] tracking-tight font-heading">
            {t.calculator.title}
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-[#334155] dark:text-[#94A3B8] leading-relaxed">
            {t.calculator.subtitle}
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap gap-2 mb-6 border-b border-[#E2E8F0] dark:border-[#1F2937] pb-3">
          <Button
            variant={activeTab === 'converter' ? 'primary' : 'secondary'}
            size="sm"
            className="rounded-[6px] h-8.5 px-3.5 text-xs font-semibold"
            onClick={() => setActiveTab('converter')}
          >
            {t.calculator.weightConverter}
          </Button>
          <Button
            variant={activeTab === 'emi' ? 'primary' : 'secondary'}
            size="sm"
            className="rounded-[6px] h-8.5 px-3.5 text-xs font-semibold"
            onClick={() => setActiveTab('emi')}
          >
            {t.calculator.emiCalculator}
          </Button>
          <Button
            variant={activeTab === 'yield' ? 'primary' : 'secondary'}
            size="sm"
            className="rounded-[6px] h-8.5 px-3.5 text-xs font-semibold"
            onClick={() => setActiveTab('yield')}
          >
            {t.calculator.yieldCalculator}
          </Button>
        </div>

        {/* TAB 1: HERB WEIGHT CONVERTER */}
        {activeTab === 'converter' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 space-y-6">
              <Card className="p-5 sm:p-6 bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1F2937] rounded-[8px] shadow-xs">
                <div className="pb-3.5 border-b border-[#E2E8F0] dark:border-[#1F2937]">
                  <h3 className="font-heading text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                    {t.calculator.weightConverter}
                  </h3>
                  <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-1">
                    {t.calculator.weightDesc}
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <InputField
                    label={t.calculator.amount}
                    type="number"
                    min="0"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                  <div>
                    <Select
                      label={t.calculator.unit}
                      value={unit}
                      onChange={setUnit}
                      options={unitOptions}
                    />
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E5E7EB] dark:border-[#1F2937] flex items-center justify-between">
                  <Button
                    variant="ghost"
                    size="sm"
                    leftIcon={<RotateCcw className="size-3.5" />}
                    onClick={() => {
                      setAmount('1')
                      setUnit('kilogram')
                    }}
                  >
                    {t.calculator.resetDefaults}
                  </Button>
                  <span className="text-xs font-mono text-[#166534] dark:text-[#4ADE80] font-semibold">
                    1 kg = 1000 g
                  </span>
                </div>
              </Card>

              <Card className="p-5 bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-[#1F2937]">
                <h4 className="font-heading text-sm font-bold text-[#111827] dark:text-[#F9FAFB] mb-3">
                  {t.calculator.quickReference}
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs font-mono text-[#4B5563] dark:text-[#9CA3AF]">
                  <div className="p-2 rounded bg-[#F5F7F6] dark:bg-[#1E293B]">1 kg = 1000 g</div>
                  <div className="p-2 rounded bg-[#F5F7F6] dark:bg-[#1E293B]">1 tola = 11.6638 g</div>
                  <div className="p-2 rounded bg-[#F5F7F6] dark:bg-[#1E293B]">1 dharni = 2.390 kg</div>
                  <div className="p-2 rounded bg-[#F5F7F6] dark:bg-[#1E293B]">1 viss = 1.630 kg</div>
                </div>
              </Card>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <Card className="p-6 sm:p-8 bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-[#1F2937] shadow-lg">
                <span className="text-xs font-mono uppercase text-[#166534] dark:text-[#4ADE80] font-bold">
                  {t.calculator.quickReference}
                </span>
                <h3 className="font-heading text-xl font-bold text-[#111827] dark:text-[#F9FAFB] mt-1 pb-4 border-b border-[#E5E7EB] dark:border-[#1F2937]">
                  {t.calculator.weightConverter}
                </h3>

                <div className="mt-5 space-y-3">
                  {[
                    { label: t.calculator.gram, value: conversion.gram, suffix: 'g' },
                    { label: t.calculator.kilogram, value: conversion.kilogram, suffix: 'kg' },
                    { label: t.calculator.tola, value: conversion.tola, suffix: 'tola' },
                    { label: t.calculator.dharni, value: conversion.dharni, suffix: 'dharni' },
                    { label: t.calculator.viss, value: conversion.viss, suffix: 'viss' },
                  ].map((row) => (
                    <div
                      key={row.suffix}
                      className="flex items-center justify-between p-4 rounded-xl bg-[#F5F7F6] dark:bg-[#1E293B] border border-[#E5E7EB] dark:border-[#374151]"
                    >
                      <span className="text-sm text-[#6B7280] dark:text-[#9CA3AF]">{row.label}</span>
                      <span className="text-lg sm:text-xl font-bold text-[#111827] dark:text-[#F9FAFB] font-heading">
                        {formatNum(row.value)}{' '}
                        <span className="text-xs font-normal">{row.suffix}</span>
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-5 border-t border-[#E5E7EB] dark:border-[#1F2937] flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-[#16A34A] dark:text-[#4ADE80]">
                    <ShieldCheck className="size-4" />
                    <span>{language === 'ne' ? 'प्रमाणित परम्परागत परिमाण' : 'Standard Nepali Units'}</span>
                  </div>
                  <a href="#contact">
                    <Button variant="primary" size="sm">
                      {t.common.bookNow}
                    </Button>
                  </a>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* TAB 2: BULK PURCHASE EMI */}
        {activeTab === 'emi' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-6">
              <Card className="p-6 sm:p-8 bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-[#1F2937]">
                <h3 className="font-heading text-lg font-bold text-[#111827] dark:text-[#F9FAFB] pb-4 border-b border-[#E5E7EB] dark:border-[#1F2937]">
                  {t.calculator.emiCalculator}
                </h3>

                <div className="mt-5 space-y-4">
                  <InputField
                    label={t.calculator.orderValue}
                    type="number"
                    value={orderValue}
                    onChange={(e) => setOrderValue(e.target.value)}
                  />
                  <InputField
                    label={t.calculator.downPayment}
                    type="number"
                    value={downPayment}
                    onChange={(e) => setDownPayment(e.target.value)}
                  />
                  <InputField
                    label={t.calculator.interestRate}
                    type="number"
                    step="0.1"
                    value={interestRate}
                    onChange={(e) => setInterestRate(e.target.value)}
                  />
                  <InputField
                    label={t.calculator.tenureYears}
                    type="number"
                    min="1"
                    max="30"
                    value={tenureYears}
                    onChange={(e) => setTenureYears(e.target.value)}
                  />
                </div>

                <div className="mt-6 pt-4 border-t border-[#E5E7EB] dark:border-[#1F2937] text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                  {t.calculator.emiDesc}
                </div>
              </Card>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <Card className="p-6 sm:p-8 bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-[#1F2937] shadow-lg">
                <span className="text-xs font-mono uppercase text-[#166534] dark:text-[#4ADE80] font-bold">
                  {t.calculator.monthlyEmi}
                </span>
                <div className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#111827] dark:text-[#F9FAFB] font-heading">
                  NPR {formatNpr(emiCalculation.emi)}{' '}
                  <span className="text-xs font-normal text-[#6B7280] dark:text-[#9CA3AF]">/ {language === 'ne' ? 'महिना' : 'month'}</span>
                </div>

                <div className="mt-6 space-y-3 pt-6 border-t border-[#E5E7EB] dark:border-[#1F2937]">
                  <div className="flex items-center justify-between text-sm py-2 border-b border-[#E5E7EB]/60 dark:border-[#1F2937]">
                    <span className="text-[#6B7280] dark:text-[#9CA3AF]">{t.calculator.principal}:</span>
                    <span className="font-semibold text-[#111827] dark:text-[#F9FAFB]">
                      NPR {formatNpr(emiCalculation.principal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm py-2 border-b border-[#E5E7EB]/60 dark:border-[#1F2937]">
                    <span className="text-[#6B7280] dark:text-[#9CA3AF]">{t.calculator.totalInterest}:</span>
                    <span className="font-semibold text-[#166534] dark:text-[#4ADE80]">
                      NPR {formatNpr(emiCalculation.totalInterest)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm py-2">
                    <span className="text-[#6B7280] dark:text-[#9CA3AF]">{t.calculator.totalPayment}:</span>
                    <span className="font-bold text-[#111827] dark:text-[#F9FAFB]">
                      NPR {formatNpr(emiCalculation.totalPayment)}
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E5E7EB] dark:border-[#1F2937]">
                  <a href="#contact">
                    <Button variant="primary" fullWidth size="md">
                      {t.common.bookNow}
                    </Button>
                  </a>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* TAB 3: DRYING YIELD CALCULATOR */}
        {activeTab === 'yield' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-6">
              <Card className="p-6 sm:p-8 bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-[#1F2937]">
                <h3 className="font-heading text-lg font-bold text-[#111827] dark:text-[#F9FAFB] pb-4 border-b border-[#E5E7EB] dark:border-[#1F2937]">
                  {t.calculator.yieldCalculator}
                </h3>

                <div className="mt-5 space-y-4">
                  <InputField
                    label={t.calculator.freshWeight}
                    type="number"
                    min="0"
                    step="0.1"
                    value={freshWeight}
                    onChange={(e) => setFreshWeight(e.target.value)}
                  />
                  <InputField
                    label={t.calculator.moistureContent}
                    type="number"
                    min="0"
                    max="100"
                    step="0.1"
                    value={moistureContent}
                    onChange={(e) => setMoistureContent(e.target.value)}
                  />
                  <InputField
                    label={t.calculator.retention}
                    type="number"
                    min="0"
                    max="100"
                    step="0.1"
                    value={retention}
                    onChange={(e) => setRetention(e.target.value)}
                  />
                </div>

                <div className="mt-6 pt-4 border-t border-[#E5E7EB] dark:border-[#1F2937] flex items-center justify-between">
                  <Button
                    variant="ghost"
                    size="sm"
                    leftIcon={<RotateCcw className="size-3.5" />}
                    onClick={() => {
                      setFreshWeight('10')
                      setMoistureContent('65')
                      setRetention('95')
                    }}
                  >
                    {t.calculator.resetDefaults}
                  </Button>
                  <span className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                    {t.calculator.yieldDesc}
                  </span>
                </div>
              </Card>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <Card className="p-6 sm:p-8 bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-[#1F2937] shadow-lg">
                <span className="text-xs font-mono uppercase text-[#166534] dark:text-[#4ADE80] font-bold">
                  {t.calculator.dryWeight}
                </span>
                <div className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#111827] dark:text-[#F9FAFB] font-heading">
                  {formatNum(yieldCalculation.dryWeight)}{' '}
                  <span className="text-xs font-normal text-[#6B7280] dark:text-[#9CA3AF]">kg</span>
                </div>

                <div className="mt-6 space-y-3 pt-6 border-t border-[#E5E7EB] dark:border-[#1F2937]">
                  <div className="flex items-center justify-between text-sm py-2 border-b border-[#E5E7EB]/60 dark:border-[#1F2937]">
                    <span className="text-[#6B7280] dark:text-[#9CA3AF]">{t.calculator.freshWeight}:</span>
                    <span className="font-semibold text-[#111827] dark:text-[#F9FAFB]">
                      {formatNum(parseFloat(freshWeight) || 0)} kg
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm py-2 border-b border-[#E5E7EB]/60 dark:border-[#1F2937]">
                    <span className="text-[#6B7280] dark:text-[#9CA3AF]">{t.calculator.yieldPercent}:</span>
                    <span className="font-semibold text-[#166534] dark:text-[#4ADE80]">
                      {formatNum(yieldCalculation.yieldPercent)}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm py-2">
                    <span className="text-[#6B7280] dark:text-[#9CA3AF]">{t.calculator.dryWeight}:</span>
                    <span className="font-bold text-[#111827] dark:text-[#F9FAFB]">
                      {formatNum(yieldCalculation.dryWeight)} kg
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E5E7EB] dark:border-[#1F2937]">
                  <a href="#contact">
                    <Button variant="primary" fullWidth size="md">
                      {t.common.bookNow}
                    </Button>
                  </a>
                </div>
              </Card>
            </div>
          </div>
        )}
      </Container>
    </div>
  )
}

export default UtilitiesPage
