
[![Capgemini Logo](public/Capgemini-Symbol.png)](https://www.capgemini.com)

# Capgemini Application Site

Welcome to the Capgemini Application Site! This project is a modern web application built with Next.js and Tailwind CSS, designed to streamline the application process for candidates.

---

## Features
- Multi-step application form
- File upload for documents
- Progress bar for form navigation
- Responsive and accessible UI
- Custom hooks for form state and navigation

## Tech Stack
- **Next.js**
- **TypeScript**
- **Tailwind CSS**
- **ESLint**

## Project Structure
```
components/
	form/
		ApplicationForm.tsx
		ProgressBar.tsx
		steps/
			StepCredentials.tsx
			StepDocuments.tsx
			StepFinalization.tsx
			StepPersonalData.tsx
	ui/
		Button.tsx
		FileUpload.tsx
		Input.tsx
		Select.tsx
constants/
	form.constants.ts
hooks/
	useFormState.ts
	useStepNavigation.ts
lib/
	utils.ts
public/
	Capgemini-Symbol.png
```

## Getting Started
1. **Install dependencies:**
	 ```bash
	 npm install
	 ```
2. **Run the development server:**
	 ```bash
	 npm run dev
	 ```
3. **Open [http://localhost:3000](http://localhost:3000) in your browser.**

## Scripts
- `dev` — Start development server
- `build` — Build for production
- `start` — Start production server
- `lint` — Run ESLint

## Contributing
Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

## License
This project is for demonstration purposes and is not affiliated with Capgemini.

---

<div align="center">
	<img src="public/Capgemini-Symbol.png" alt="Capgemini Logo" width="120" />
</div>
