export interface Response {
  msgRsHdr: MsgRsHdr;
  body: Body;
}

export interface Body {
  result: any[];
}

export interface MsgRsHdr {
  error: Error;
  
}
export interface Error{
    status: number;
    statusDesc: string;
}
