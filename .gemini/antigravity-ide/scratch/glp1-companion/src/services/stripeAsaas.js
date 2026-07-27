/**
 * Serviço de Integração com Gateways de Pagamento (Stripe & Asaas / Pix)
 */

export async function createStripeCheckoutSession({ plan = 'annual', userId = 'demo' }) {
  console.log(`[Stripe Checkout] Iniciando sessão de checkout no plano: ${plan}`);
  // Simulador de redirecionamento para Hosted Checkout do Stripe
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        checkoutUrl: 'https://checkout.stripe.com/demo-session',
      });
    }, 800);
  });
}

export async function generatePixPayment({ plan = 'annual', amount = 226.86 }) {
  console.log(`[Asaas/Pix] Gerando chave Pix para o plano: ${plan} no valor de R$ ${amount}`);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        pixId: `pix_${Date.now()}`,
        copyPasteCode: '00020126580014BR.GOV.BCB.PIX0136123e4567-e89b-12d3-a456-4266141740005204000053039865406226.865802BR5915GLP1 COMPANION6009SAO PAULO62070503***6304E2CA',
        qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=GLP1_COMPANION_PIX_PAYMENT',
        expiresInSeconds: 900,
      });
    }, 600);
  });
}

export async function checkPixPaymentStatus(pixId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Retorna sucesso para fins de teste dinâmico
      resolve({
        status: 'PAID', // 'PENDING' | 'PAID'
        paidAt: new Date().toISOString(),
      });
    }, 1500);
  });
}
