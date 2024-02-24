export interface Candidacy {
  uuid?: string
  lastname: string
  firstname?: string
  email: string
  tel?: string
  adress?: string
  info?: string
  uuidTraining?: string
  uuidAccount?: string
}

export declare type Candidacies = Candidacy[]

export function createNewCandidacy(): Candidacy {
  return {
    uuid: '',
    lastname: '',
    firstname: '',
    email: '',
    tel: '',
    adress: '',
    info: '',
    uuidTraining: '',
    uuidAccount: '',
  }
}
