import { useEffect, useState } from "react";

const STORAGE_KEY = "otp_expiry";

export function useOtpTimer(duration: number = 60) {
	const [timeLeft, setTimeLeft] = useState<number>(0);

	useEffect(() => {
		const storedExpiry = localStorage.getItem(STORAGE_KEY);

		if (storedExpiry) {
			const remaining = Math.floor((Number(storedExpiry) - Date.now()) / 1000);
			// eslint-disable-next-line react-hooks/set-state-in-effect
			setTimeLeft(remaining > 0 ? remaining : 0);
		}
	}, []);

	useEffect(() => {
		if (timeLeft <= 0) return;

		const interval = setInterval(() => {
			setTimeLeft((prev) => {
				if (prev <= 1) {
					localStorage.removeItem(STORAGE_KEY);
					return 0;
				}
				return prev - 1;
			});
		}, 1000);

		return () => clearInterval(interval);
	}, [timeLeft]);

	const startTimer = () => {
		const expiry = Date.now() + duration * 1000;
		localStorage.setItem(STORAGE_KEY, expiry.toString());
		setTimeLeft(duration);
	};

	return {
		timeLeft,
		startTimer,
		canResend: timeLeft === 0,
	};
}
