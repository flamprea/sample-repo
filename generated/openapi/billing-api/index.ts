// AUTO-GENERATED — DO NOT EDIT BY HAND
// Regenerate with: make codegen
// Source: services/billing-api OpenAPI spec

export class BillingApiClient {
  constructor(private baseUrl: string) {}

  async getInvoice(id: string): Promise<Invoice> {
    const res = await fetch(`${this.baseUrl}/v1/invoices/${id}`);
    return res.json();
  }

  async getInvoiceCreate(id: string): Promise<InvoiceCreate> {
    const res = await fetch(`${this.baseUrl}/v1/invoicecreates/${id}`);
    return res.json();
  }

  async getInvoiceResponse(id: string): Promise<InvoiceResponse> {
    const res = await fetch(`${this.baseUrl}/v1/invoiceresponses/${id}`);
    return res.json();
  }

  async getUsageEvent(id: string): Promise<UsageEvent> {
    const res = await fetch(`${this.baseUrl}/v1/usageevents/${id}`);
    return res.json();
  }

  async getUsageEventCreate(id: string): Promise<UsageEventCreate> {
    const res = await fetch(`${this.baseUrl}/v1/usageeventcreates/${id}`);
    return res.json();
  }

  async getMoney(id: string): Promise<Money> {
    const res = await fetch(`${this.baseUrl}/v1/moneys/${id}`);
    return res.json();
  }

  async getErrorResponse(id: string): Promise<ErrorResponse> {
    const res = await fetch(`${this.baseUrl}/v1/errorresponses/${id}`);
    return res.json();
  }

  async getPagination(id: string): Promise<Pagination> {
    const res = await fetch(`${this.baseUrl}/v1/paginations/${id}`);
    return res.json();
  }

  async getTenant(id: string): Promise<Tenant> {
    const res = await fetch(`${this.baseUrl}/v1/tenants/${id}`);
    return res.json();
  }

  async getSubscription(id: string): Promise<Subscription> {
    const res = await fetch(`${this.baseUrl}/v1/subscriptions/${id}`);
    return res.json();
  }

  async getPayment(id: string): Promise<Payment> {
    const res = await fetch(`${this.baseUrl}/v1/payments/${id}`);
    return res.json();
  }

  async getRefund(id: string): Promise<Refund> {
    const res = await fetch(`${this.baseUrl}/v1/refunds/${id}`);
    return res.json();
  }

  async getLedgerEntry(id: string): Promise<LedgerEntry> {
    const res = await fetch(`${this.baseUrl}/v1/ledgerentrys/${id}`);
    return res.json();
  }

  async getWebhook(id: string): Promise<Webhook> {
    const res = await fetch(`${this.baseUrl}/v1/webhooks/${id}`);
    return res.json();
  }

  async getNotification(id: string): Promise<Notification> {
    const res = await fetch(`${this.baseUrl}/v1/notifications/${id}`);
    return res.json();
  }

  async getTaxLine(id: string): Promise<TaxLine> {
    const res = await fetch(`${this.baseUrl}/v1/taxlines/${id}`);
    return res.json();
  }

  async getCredit(id: string): Promise<Credit> {
    const res = await fetch(`${this.baseUrl}/v1/credits/${id}`);
    return res.json();
  }

  async getAuditEntry(id: string): Promise<AuditEntry> {
    const res = await fetch(`${this.baseUrl}/v1/auditentrys/${id}`);
    return res.json();
  }

  /** Synthetic API operation 0 */
  async operation_0(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/0`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 1 */
  async operation_1(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/1`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 2 */
  async operation_2(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/2`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 3 */
  async operation_3(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/3`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 4 */
  async operation_4(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/4`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 5 */
  async operation_5(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/5`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 6 */
  async operation_6(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/6`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 7 */
  async operation_7(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/7`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 8 */
  async operation_8(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/8`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 9 */
  async operation_9(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/9`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 10 */
  async operation_10(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/10`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 11 */
  async operation_11(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/11`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 12 */
  async operation_12(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/12`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 13 */
  async operation_13(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/13`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 14 */
  async operation_14(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/14`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 15 */
  async operation_15(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/15`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 16 */
  async operation_16(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/16`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 17 */
  async operation_17(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/17`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 18 */
  async operation_18(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/18`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 19 */
  async operation_19(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/19`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 20 */
  async operation_20(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/20`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 21 */
  async operation_21(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/21`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 22 */
  async operation_22(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/22`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 23 */
  async operation_23(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/23`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 24 */
  async operation_24(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/24`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 25 */
  async operation_25(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/25`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 26 */
  async operation_26(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/26`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 27 */
  async operation_27(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/27`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 28 */
  async operation_28(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/28`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 29 */
  async operation_29(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/29`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 30 */
  async operation_30(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/30`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 31 */
  async operation_31(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/31`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 32 */
  async operation_32(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/32`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 33 */
  async operation_33(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/33`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 34 */
  async operation_34(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/34`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 35 */
  async operation_35(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/35`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 36 */
  async operation_36(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/36`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 37 */
  async operation_37(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/37`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 38 */
  async operation_38(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/38`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 39 */
  async operation_39(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/39`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 40 */
  async operation_40(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/40`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 41 */
  async operation_41(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/41`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 42 */
  async operation_42(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/42`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 43 */
  async operation_43(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/43`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 44 */
  async operation_44(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/44`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 45 */
  async operation_45(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/45`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 46 */
  async operation_46(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/46`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 47 */
  async operation_47(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/47`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 48 */
  async operation_48(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/48`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 49 */
  async operation_49(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/49`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 50 */
  async operation_50(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/50`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 51 */
  async operation_51(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/51`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 52 */
  async operation_52(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/52`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 53 */
  async operation_53(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/53`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 54 */
  async operation_54(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/54`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 55 */
  async operation_55(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/55`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 56 */
  async operation_56(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/56`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 57 */
  async operation_57(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/57`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 58 */
  async operation_58(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/58`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 59 */
  async operation_59(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/59`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 60 */
  async operation_60(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/60`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 61 */
  async operation_61(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/61`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 62 */
  async operation_62(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/62`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 63 */
  async operation_63(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/63`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 64 */
  async operation_64(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/64`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 65 */
  async operation_65(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/65`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 66 */
  async operation_66(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/66`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 67 */
  async operation_67(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/67`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 68 */
  async operation_68(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/68`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 69 */
  async operation_69(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/69`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 70 */
  async operation_70(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/70`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 71 */
  async operation_71(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/71`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 72 */
  async operation_72(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/72`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 73 */
  async operation_73(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/73`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 74 */
  async operation_74(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/74`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 75 */
  async operation_75(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/75`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 76 */
  async operation_76(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/76`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 77 */
  async operation_77(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/77`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 78 */
  async operation_78(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/78`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 79 */
  async operation_79(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/79`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 80 */
  async operation_80(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/80`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 81 */
  async operation_81(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/81`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 82 */
  async operation_82(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/82`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 83 */
  async operation_83(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/83`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 84 */
  async operation_84(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/84`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 85 */
  async operation_85(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/85`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 86 */
  async operation_86(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/86`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 87 */
  async operation_87(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/87`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 88 */
  async operation_88(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/88`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 89 */
  async operation_89(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/89`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 90 */
  async operation_90(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/90`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 91 */
  async operation_91(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/91`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 92 */
  async operation_92(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/92`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 93 */
  async operation_93(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/93`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 94 */
  async operation_94(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/94`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 95 */
  async operation_95(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/95`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 96 */
  async operation_96(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/96`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 97 */
  async operation_97(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/97`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 98 */
  async operation_98(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/98`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 99 */
  async operation_99(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/99`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 100 */
  async operation_100(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/100`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 101 */
  async operation_101(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/101`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 102 */
  async operation_102(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/102`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 103 */
  async operation_103(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/103`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 104 */
  async operation_104(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/104`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 105 */
  async operation_105(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/105`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 106 */
  async operation_106(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/106`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 107 */
  async operation_107(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/107`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 108 */
  async operation_108(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/108`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 109 */
  async operation_109(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/109`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 110 */
  async operation_110(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/110`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 111 */
  async operation_111(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/111`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 112 */
  async operation_112(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/112`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 113 */
  async operation_113(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/113`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 114 */
  async operation_114(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/114`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 115 */
  async operation_115(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/115`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 116 */
  async operation_116(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/116`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 117 */
  async operation_117(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/117`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 118 */
  async operation_118(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/118`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 119 */
  async operation_119(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/119`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 120 */
  async operation_120(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/120`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 121 */
  async operation_121(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/121`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 122 */
  async operation_122(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/122`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 123 */
  async operation_123(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/123`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 124 */
  async operation_124(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/124`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 125 */
  async operation_125(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/125`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 126 */
  async operation_126(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/126`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 127 */
  async operation_127(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/127`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 128 */
  async operation_128(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/128`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 129 */
  async operation_129(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/129`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 130 */
  async operation_130(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/130`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 131 */
  async operation_131(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/131`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 132 */
  async operation_132(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/132`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 133 */
  async operation_133(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/133`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 134 */
  async operation_134(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/134`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 135 */
  async operation_135(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/135`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 136 */
  async operation_136(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/136`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 137 */
  async operation_137(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/137`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 138 */
  async operation_138(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/138`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 139 */
  async operation_139(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/139`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 140 */
  async operation_140(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/140`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 141 */
  async operation_141(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/141`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 142 */
  async operation_142(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/142`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 143 */
  async operation_143(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/143`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 144 */
  async operation_144(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/144`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 145 */
  async operation_145(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/145`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 146 */
  async operation_146(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/146`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 147 */
  async operation_147(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/147`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 148 */
  async operation_148(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/148`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 149 */
  async operation_149(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/149`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 150 */
  async operation_150(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/150`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 151 */
  async operation_151(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/151`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 152 */
  async operation_152(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/152`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 153 */
  async operation_153(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/153`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 154 */
  async operation_154(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/154`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 155 */
  async operation_155(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/155`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 156 */
  async operation_156(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/156`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 157 */
  async operation_157(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/157`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 158 */
  async operation_158(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/158`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 159 */
  async operation_159(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/159`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 160 */
  async operation_160(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/160`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 161 */
  async operation_161(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/161`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 162 */
  async operation_162(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/162`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 163 */
  async operation_163(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/163`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 164 */
  async operation_164(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/164`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 165 */
  async operation_165(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/165`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 166 */
  async operation_166(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/166`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 167 */
  async operation_167(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/167`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 168 */
  async operation_168(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/168`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 169 */
  async operation_169(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/169`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 170 */
  async operation_170(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/170`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 171 */
  async operation_171(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/171`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 172 */
  async operation_172(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/172`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 173 */
  async operation_173(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/173`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 174 */
  async operation_174(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/174`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 175 */
  async operation_175(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/175`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 176 */
  async operation_176(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/176`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 177 */
  async operation_177(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/177`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 178 */
  async operation_178(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/178`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 179 */
  async operation_179(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/179`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 180 */
  async operation_180(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/180`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 181 */
  async operation_181(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/181`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 182 */
  async operation_182(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/182`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 183 */
  async operation_183(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/183`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 184 */
  async operation_184(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/184`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 185 */
  async operation_185(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/185`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 186 */
  async operation_186(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/186`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 187 */
  async operation_187(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/187`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 188 */
  async operation_188(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/188`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 189 */
  async operation_189(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/189`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 190 */
  async operation_190(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/190`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 191 */
  async operation_191(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/191`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 192 */
  async operation_192(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/192`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 193 */
  async operation_193(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/193`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 194 */
  async operation_194(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/194`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 195 */
  async operation_195(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/195`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 196 */
  async operation_196(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/196`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 197 */
  async operation_197(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/197`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 198 */
  async operation_198(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/198`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 199 */
  async operation_199(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/199`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 200 */
  async operation_200(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/200`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 201 */
  async operation_201(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/201`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 202 */
  async operation_202(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/202`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 203 */
  async operation_203(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/203`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 204 */
  async operation_204(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/204`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 205 */
  async operation_205(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/205`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 206 */
  async operation_206(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/206`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 207 */
  async operation_207(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/207`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 208 */
  async operation_208(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/208`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 209 */
  async operation_209(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/209`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 210 */
  async operation_210(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/210`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 211 */
  async operation_211(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/211`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 212 */
  async operation_212(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/212`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 213 */
  async operation_213(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/213`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 214 */
  async operation_214(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/214`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 215 */
  async operation_215(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/215`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 216 */
  async operation_216(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/216`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 217 */
  async operation_217(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/217`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 218 */
  async operation_218(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/218`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 219 */
  async operation_219(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/219`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 220 */
  async operation_220(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/220`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 221 */
  async operation_221(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/221`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 222 */
  async operation_222(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/222`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 223 */
  async operation_223(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/223`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 224 */
  async operation_224(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/224`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 225 */
  async operation_225(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/225`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 226 */
  async operation_226(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/226`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 227 */
  async operation_227(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/227`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 228 */
  async operation_228(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/228`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 229 */
  async operation_229(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/229`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 230 */
  async operation_230(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/230`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 231 */
  async operation_231(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/231`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 232 */
  async operation_232(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/232`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 233 */
  async operation_233(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/233`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 234 */
  async operation_234(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/234`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 235 */
  async operation_235(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/235`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 236 */
  async operation_236(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/236`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 237 */
  async operation_237(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/237`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 238 */
  async operation_238(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/238`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 239 */
  async operation_239(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/239`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 240 */
  async operation_240(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/240`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 241 */
  async operation_241(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/241`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 242 */
  async operation_242(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/242`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 243 */
  async operation_243(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/243`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 244 */
  async operation_244(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/244`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 245 */
  async operation_245(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/245`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 246 */
  async operation_246(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/246`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 247 */
  async operation_247(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/247`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 248 */
  async operation_248(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/248`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 249 */
  async operation_249(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/249`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 250 */
  async operation_250(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/250`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 251 */
  async operation_251(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/251`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 252 */
  async operation_252(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/252`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 253 */
  async operation_253(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/253`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 254 */
  async operation_254(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/254`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 255 */
  async operation_255(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/255`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 256 */
  async operation_256(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/256`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 257 */
  async operation_257(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/257`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 258 */
  async operation_258(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/258`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 259 */
  async operation_259(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/259`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 260 */
  async operation_260(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/260`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 261 */
  async operation_261(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/261`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 262 */
  async operation_262(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/262`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 263 */
  async operation_263(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/263`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 264 */
  async operation_264(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/264`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 265 */
  async operation_265(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/265`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 266 */
  async operation_266(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/266`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 267 */
  async operation_267(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/267`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 268 */
  async operation_268(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/268`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 269 */
  async operation_269(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/269`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 270 */
  async operation_270(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/270`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 271 */
  async operation_271(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/271`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 272 */
  async operation_272(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/272`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 273 */
  async operation_273(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/273`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 274 */
  async operation_274(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/274`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 275 */
  async operation_275(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/275`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 276 */
  async operation_276(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/276`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 277 */
  async operation_277(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/277`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 278 */
  async operation_278(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/278`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 279 */
  async operation_279(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/279`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 280 */
  async operation_280(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/280`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 281 */
  async operation_281(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/281`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 282 */
  async operation_282(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/282`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 283 */
  async operation_283(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/283`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 284 */
  async operation_284(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/284`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 285 */
  async operation_285(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/285`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 286 */
  async operation_286(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/286`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 287 */
  async operation_287(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/287`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 288 */
  async operation_288(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/288`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 289 */
  async operation_289(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/289`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 290 */
  async operation_290(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/290`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 291 */
  async operation_291(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/291`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 292 */
  async operation_292(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/292`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 293 */
  async operation_293(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/293`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 294 */
  async operation_294(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/294`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 295 */
  async operation_295(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/295`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 296 */
  async operation_296(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/296`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 297 */
  async operation_297(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/297`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 298 */
  async operation_298(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/298`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 299 */
  async operation_299(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/299`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 300 */
  async operation_300(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/300`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 301 */
  async operation_301(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/301`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 302 */
  async operation_302(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/302`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 303 */
  async operation_303(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/303`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 304 */
  async operation_304(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/304`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 305 */
  async operation_305(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/305`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 306 */
  async operation_306(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/306`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 307 */
  async operation_307(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/307`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 308 */
  async operation_308(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/308`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 309 */
  async operation_309(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/309`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 310 */
  async operation_310(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/310`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 311 */
  async operation_311(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/311`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 312 */
  async operation_312(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/312`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 313 */
  async operation_313(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/313`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 314 */
  async operation_314(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/314`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 315 */
  async operation_315(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/315`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 316 */
  async operation_316(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/316`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 317 */
  async operation_317(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/317`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 318 */
  async operation_318(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/318`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 319 */
  async operation_319(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/319`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 320 */
  async operation_320(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/320`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 321 */
  async operation_321(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/321`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 322 */
  async operation_322(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/322`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 323 */
  async operation_323(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/323`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 324 */
  async operation_324(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/324`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 325 */
  async operation_325(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/325`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 326 */
  async operation_326(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/326`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 327 */
  async operation_327(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/327`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 328 */
  async operation_328(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/328`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 329 */
  async operation_329(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/329`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 330 */
  async operation_330(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/330`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 331 */
  async operation_331(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/331`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 332 */
  async operation_332(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/332`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 333 */
  async operation_333(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/333`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 334 */
  async operation_334(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/334`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 335 */
  async operation_335(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/335`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 336 */
  async operation_336(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/336`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 337 */
  async operation_337(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/337`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 338 */
  async operation_338(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/338`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 339 */
  async operation_339(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/339`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 340 */
  async operation_340(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/340`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 341 */
  async operation_341(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/341`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 342 */
  async operation_342(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/342`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 343 */
  async operation_343(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/343`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 344 */
  async operation_344(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/344`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 345 */
  async operation_345(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/345`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 346 */
  async operation_346(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/346`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 347 */
  async operation_347(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/347`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 348 */
  async operation_348(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/348`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 349 */
  async operation_349(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/349`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 350 */
  async operation_350(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/350`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 351 */
  async operation_351(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/351`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 352 */
  async operation_352(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/352`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 353 */
  async operation_353(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/353`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 354 */
  async operation_354(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/354`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 355 */
  async operation_355(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/355`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 356 */
  async operation_356(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/356`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 357 */
  async operation_357(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/357`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 358 */
  async operation_358(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/358`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 359 */
  async operation_359(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/359`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 360 */
  async operation_360(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/360`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 361 */
  async operation_361(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/361`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 362 */
  async operation_362(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/362`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 363 */
  async operation_363(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/363`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 364 */
  async operation_364(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/364`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 365 */
  async operation_365(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/365`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 366 */
  async operation_366(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/366`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 367 */
  async operation_367(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/367`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 368 */
  async operation_368(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/368`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 369 */
  async operation_369(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/369`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 370 */
  async operation_370(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/370`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 371 */
  async operation_371(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/371`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 372 */
  async operation_372(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/372`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 373 */
  async operation_373(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/373`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 374 */
  async operation_374(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/374`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 375 */
  async operation_375(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/375`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 376 */
  async operation_376(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/376`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 377 */
  async operation_377(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/377`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 378 */
  async operation_378(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/378`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 379 */
  async operation_379(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/379`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 380 */
  async operation_380(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/380`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 381 */
  async operation_381(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/381`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 382 */
  async operation_382(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/382`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 383 */
  async operation_383(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/383`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 384 */
  async operation_384(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/384`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 385 */
  async operation_385(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/385`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 386 */
  async operation_386(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/386`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 387 */
  async operation_387(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/387`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 388 */
  async operation_388(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/388`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 389 */
  async operation_389(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/389`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 390 */
  async operation_390(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/390`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 391 */
  async operation_391(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/391`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 392 */
  async operation_392(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/392`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 393 */
  async operation_393(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/393`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 394 */
  async operation_394(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/394`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 395 */
  async operation_395(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/395`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 396 */
  async operation_396(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/396`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 397 */
  async operation_397(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/397`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 398 */
  async operation_398(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/398`, { method: 'POST', body: JSON.stringify(payload) });
  }

  /** Synthetic API operation 399 */
  async operation_399(payload: Record<string, unknown>): Promise<unknown> {
    return fetch(`${this.baseUrl}/v1/op/399`, { method: 'POST', body: JSON.stringify(payload) });
  }

}