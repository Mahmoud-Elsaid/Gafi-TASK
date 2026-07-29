


  export interface Root {
  id: number
  requestNumber: any
  status: Status
  source: string
  paymentMethod: string
  contractSignatureCount: number
  vip: boolean
  migrated: boolean
  paidVIP: boolean
  paidFees: boolean
  notaryIntegration: boolean
  editMode: boolean
  editLockedBy: any
  editLockedAt: any
  establishedLaw: EstablishedLaw
  legalSituation: LegalSituation
  establishmentType: EstablishmentType
  investmentNature: any
  freeZoneType: any
  companyData: any
  addressData: any
  rejectionReason: any
  lastUpdateUser: any
  documentGenerationUser: any
  documentGenerationDate: any
  createdDate: string
  sendDate: any
  lastModifiedDate: string
  startStep: any
}

export interface Status {
  arLabel: string
  value: string
  enLabel: string
}

export interface EstablishedLaw {
  id: number
  nameEn: string
  nameAr: string
  code: string
  active: boolean
}

export interface LegalSituation {
  id: number
  nameEn: string
  nameAr: string
  code: string
  onsite: boolean
  establishedLawId: number
  active: boolean
}

export interface EstablishmentType {
  id: number
  nameEn: string
  nameAr: string
  code: string
  legalSituationId: number
  active: boolean
}


