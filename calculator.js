class Calculator {
    constructor() {
        this.currentExpression = '';
    }

    append(value) {
        this.currentExpression += value;
        return this.currentExpression;
    }

    clear() {
        this.currentExpression = '';
        return this.currentExpression;
    }

    calculate() {
        try {
            if (this.currentExpression === '') return '';

            // Remove invalid characters to prevent injection
            const sanitized = this.currentExpression.replace(/[^0-9+\-*/.]/g, '');

            // Use Function to evaluate the mathematical string securely
            const result = new Function('return ' + sanitized)();

            // Handle edge cases like Infinity or NaN
            if (!isFinite(result) || isNaN(result)) {
                this.currentExpression = '';
                return 'Error';
            }

            this.currentExpression = String(result);
            return this.currentExpression;
        } catch (error) {
            this.currentExpression = '';
            return 'Error';
        }
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = Calculator;
}