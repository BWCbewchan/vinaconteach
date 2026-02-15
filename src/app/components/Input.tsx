"use client";

import { FormInput, SearchInput as UiSearchInput, type FormInputProps, type SearchInputProps as UiSearchInputProps } from "@/components/ui/form-input";

export type InputProps = FormInputProps;
export type SearchInputProps = UiSearchInputProps;

/**
 * Input component wrapper around FormInput for backward compatibility
 * @deprecated Use @/components/ui/form-input directly
 */
export const Input = FormInput;

/**
 * SearchInput component wrapper
 * @deprecated Use @/components/ui/form-input directly
 */
export const SearchInput = UiSearchInput;
