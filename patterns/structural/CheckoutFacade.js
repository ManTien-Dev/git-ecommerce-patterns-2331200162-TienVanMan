import { InventoryService } from '../../services/InventoryService.js';
import { PaymentService } from '../../services/PaymentService.js';
import { ShippingService } from '../../services/ShippingService.js';

class CheckoutFacade {
    constructor() {
        this.inventoryService = new InventoryService();
        this.paymentService = new PaymentService();
        this.shippingService = new ShippingService();
    }

    placeOrder(orderDetails) {
        // 1. Check if all products are in stock
        const inStock = this.inventoryService.checkStock(orderDetails.productIds);
        if (!inStock) {
            console.log('[Checkout] Order failed: Items out of stock.');
            return false;
        }

        // 2. Process the payment
        const amount = orderDetails.amount || 100;
        const paymentSuccess = this.paymentService.processPayment(orderDetails.userId, amount);
        if (!paymentSuccess) {
            console.log('[Checkout] Order failed: Payment failed.');
            return false;
        }

        // 3. Arrange shipping
        const shippingDetails = this.shippingService.arrangeShipping(orderDetails.userId, orderDetails.shippingInfo);
        console.log(`[Checkout] Order placed successfully! Tracking ID: ${shippingDetails.trackingId}`);
        return true;
    }
}

export { CheckoutFacade };
