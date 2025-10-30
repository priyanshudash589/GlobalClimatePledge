export interface PledgeFormData {
  name: string
  email: string
  mobile: string
  state: string
  profileType: 'Student' | 'Working Professional' | 'Other'
  commitments: string[]
}
