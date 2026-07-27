/**
 * Serviço de Gerenciamento de Notificações PWA / Navegador
 */

export function isNotificationSupported() {
  return typeof window !== 'undefined' && 'Notification' in window;
}

export function getNotificationPermission() {
  if (!isNotificationSupported()) return 'unsupported';
  return Notification.permission;
}

export async function requestNotificationPermission() {
  if (!isNotificationSupported()) {
    return { success: false, permission: 'unsupported' };
  }

  try {
    const permission = await Notification.requestPermission();
    return {
      success: permission === 'granted',
      permission,
    };
  } catch (error) {
    console.error('Erro ao solicitar permissão de notificação:', error);
    return { success: false, permission: getNotificationPermission() };
  }
}

export async function sendLocalNotification(title, options = {}) {
  if (!isNotificationSupported() || Notification.permission !== 'granted') {
    console.warn('Notificações não estão permitidas ou suportadas.');
    return false;
  }

  const defaultOptions = {
    icon: '/icon-192.png',
    badge: '/icon-192.png',
    vibrate: [200, 100, 200],
    tag: 'glp1-notification',
    renotify: true,
    ...options,
  };

  try {
    // Tentar via Service Worker se registrado para melhor suporte mobile/PWA
    if ('serviceWorker' in navigator) {
      const registration = await navigator.serviceWorker.getRegistration();
      if (registration && registration.showNotification) {
        await registration.showNotification(title, defaultOptions);
        return true;
      }
    }

    // Fallback para Notification API padrão do navegador
    new Notification(title, defaultOptions);
    return true;
  } catch (error) {
    console.error('Erro ao enviar notificação:', error);
    return false;
  }
}

/**
 * Verifica se a dose semanal está vencida ou se vence hoje e dispara notificação.
 */
export function checkAndNotifyNextDose(lastInjection, intervalDays = 7) {
  if (!lastInjection || !lastInjection.applied_at) return;

  const injectedDate = new Date(lastInjection.applied_at);
  const nextDoseDate = new Date(injectedDate.getTime() + intervalDays * 24 * 60 * 60 * 1000);
  const now = new Date();

  const diffTime = nextDoseDate - now;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays <= 0) {
    sendLocalNotification('💉 Hora da sua Dose GLP-1!', {
      body: `Hoje é dia da sua aplicação de ${lastInjection.medication} ${lastInjection.dose_mg}mg. Abra o app para ver o local de rotação ideal.`,
      tag: 'dose-reminder-due',
    });
  } else if (diffDays === 1) {
    sendLocalNotification('⏰ Lembrete de Dose GLP-1 Amanhã', {
      body: `Sua próxima aplicação de ${lastInjection.medication} está agendada para amanhã.`,
      tag: 'dose-reminder-tomorrow',
    });
  }
}

/**
 * Lembrete de ingestão de água.
 */
export function checkAndNotifyWaterIntake(consumedMl, targetMl) {
  if (consumedMl >= targetMl) return;
  const percentage = Math.round((consumedMl / targetMl) * 100);

  if (percentage < 50) {
    sendLocalNotification('💧 Lembrete de Hidratação GLP-1', {
      body: `Você consumiu ${consumedMl}ml de água hoje (${percentage}% da sua meta de ${targetMl}ml). A hidratação ajuda a evitar efeitos colaterais!`,
      tag: 'water-reminder',
    });
  }
}
