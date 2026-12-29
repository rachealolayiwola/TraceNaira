'use client'
import { Mono } from './BankPicker'

export function BankField({ label, value, onClick }: { label: string; value: string; onClick: () => void }) {
  return (
    <button type="button" className={`bf${value ? ' filled' : ''}`} onClick={onClick}>
      {value ? (
        <Mono name={value} size={44} />
      ) : (
        <span className="bf-icon" aria-hidden>
          <svg viewBox="0 0 24 24"><path d="M3 10 12 4l9 6M5 10v8m5-8v8m4-8v8m5-8v8M3 20h18" /></svg>
        </span>
      )}
      <span className="bf-text">
        <small>{label}</small>
        <strong>{value || 'Choose bank'}</strong>
      </span>
      <svg viewBox="0 0 24 24" className="bf-chev" aria-hidden><path d="m9 6 6 6-6 6" /></svg>
    </button>
  )
}