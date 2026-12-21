// Reference amounts in USD. Mockups only, never used to collect payment.
export const plans = [
  { id: "professional", amount: 369, icon: "person", page: "certification", anchor: "apply" },
  { id: "venue", amount: 995, icon: "business", page: "certification", anchor: "apply" },
  { id: "transport", amount: 2690, icon: "plane", page: "certification", anchor: "apply" },
  { id: "responders", amount: 290, icon: "responders", page: "first-responders", anchor: "request" },
] as const;
