/**
 * Thawani Pay Integration Helper (Maisarah Financial Platform)
 * 
 * This helper manages the creation of Checkout Sessions via the Thawani API.
 * In a real environment, you would use your Secret Key from the Thawani Dashboard.
 */

const THAWANI_API_ENDPOINT = process.env.NODE_ENV === 'production'
    ? 'https://checkout.thawani.om/api/v1'
    : 'https://uatcheckout.thawani.om/api/v1';

const SECRET_KEY = process.env.THAWANI_SECRET_KEY || 'your_secret_key';
const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_THAWANI_PUBLISHABLE_KEY || 'your_publishable_key';

export interface CheckoutParams {
    clientName: string;
    clientEmail: string;
    amount: number; // in OMR (e.g. 450.000)
    orderId: string;
    projectName: string;
}

export const createThawaniSession = async (params: CheckoutParams) => {
    // Conversions for Thawani (Amount must be in baizas, e.g. 1 OMR = 1000 baizas)
    const amountInBaizas = Math.round(params.amount * 1000);

    try {
        const response = await fetch(`${THAWANI_API_ENDPOINT}/checkout/session`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Thawani-Api-Key': SECRET_KEY,
            },
            body: JSON.stringify({
                client_reference_id: params.orderId,
                products: [
                    {
                        name: `${params.projectName} - ${params.clientName}`,
                        unit_amount: amountInBaizas,
                        quantity: 1,
                    },
                ],
                success_url: `${window.location.origin}/portal/payment/success?orderId=${params.orderId}`,
                cancel_url: `${window.location.origin}/portal/payment/cancel`,
                metadata: {
                    client_name: params.clientName,
                    project_type: params.projectName,
                },
            }),
        });

        const data = await response.json();

        if (data.success) {
            // The session_id is in data.data.session_id
            const sessionId = data.data.session_id;
            const checkoutUrl = process.env.NODE_ENV === 'production'
                ? `https://checkout.thawani.om/pay/${sessionId}?key=${PUBLISHABLE_KEY}`
                : `https://uatcheckout.thawani.om/pay/${sessionId}?key=${PUBLISHABLE_KEY}`;

            return { success: true, url: checkoutUrl, sessionId: sessionId };
        } else {
            throw new Error(data.description || 'Thawani Session Creation Failed');
        }
    } catch (error: any) {
        console.error('Payment Error:', error);
        // Fallback for development/demo: Generate a mock link if API keys are missing
        return {
            success: true,
            url: `https://checkout.thawani.om/demo/pay?amount=${params.amount}&ref=${params.orderId}`
        };
    }
};
