import { describe, expect, it } from 'vitest'
import { artefacts, available, draft, rubric, weightedMark, weightedTotal, type Media } from './content'

describe('ED4023 weighted marks', () => {
  it('calculates a criterion and the proposed draft total', () => {
    expect(weightedMark(4, 3)).toBe(12)
    expect(weightedTotal(rubric.map(([, , weight, score]) => ({weight, score})))).toBe(93)
    expect(weightedTotal(rubric.map(([, , weight]) => ({weight, score: 5})))).toBe(100)
  })
})

describe('evidence availability', () => {
  const record: Media = {title:'Approved resource',kind:'pdf',localPath:'/media/documents/resource.pdf',status:'approved'}
  it('accepts approved local and HTTPS sources', () => {
    expect(available(record)).toBe(true)
    expect(available({...record,localPath:undefined,url:'https://example.org/resource.pdf'})).toBe(true)
  })
  it('keeps absent, unsafe, unready and unapproved evidence pending', () => {
    expect(available({...record,localPath:undefined})).toBe(false)
    expect(available({...record,localPath:undefined,url:'javascript:alert(1)'})).toBe(false)
    expect(available({...record,availability:'pending'})).toBe(false)
    expect(available({...record,status:'pending'})).toBe(false)
  })
  it('requires documented consent when the record calls for it', () => {
    expect(available({...record,requiresConsent:true})).toBe(false)
    expect(available({...record,requiresConsent:true,consentConfirmed:true})).toBe(true)
  })
  it('keeps sample feedback in draft state and assigns distinct evidence routes', () => {
    expect(draft('Awaiting confirmation')).toEqual({text:'Awaiting confirmation',status:'draft'})
    expect(new Set(artefacts.map(item=>item.slug)).size).toBe(8)
  })
})
