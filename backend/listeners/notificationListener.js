const parcelEvents = require('../events/parcelEvents');
module.exports = function registerNotificationListener() {
  if (parcelEvents.listenerCount('parcel-booked') > 0) return;
  parcelEvents.on('parcel-booked', async (payload) => {
    try {
      console.log(`[NOTIFY] start ${new Date().toISOString()} ${payload.trackingId} ${payload.customerEmail}`);
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log(`[NOTIFY] done ${new Date().toISOString()} ${payload.destinationCity}`);
    } catch (error) {
      console.error('[NOTIFY] listener error:', error.message);
    }
  });
};
