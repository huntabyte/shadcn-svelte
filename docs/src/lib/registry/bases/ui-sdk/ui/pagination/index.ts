import Content from "./pagination-content.svelte";
import Ellipsis from "./pagination-ellipsis.svelte";
import Item from "./pagination-item.svelte";
import Link from "./pagination-link.svelte";
import Next from "./pagination-next.svelte";
import Previous from "./pagination-previous.svelte";
import Root from "./pagination.svelte";

export {
	Root,
	Content,
	Item,
	Link,
	Previous as PrevButton,
	Next as NextButton,
	Ellipsis,
	Previous,
	Next,
	//
	Root as Pagination,
	Content as PaginationContent,
	Item as PaginationItem,
	Link as PaginationLink,
	Previous as PaginationPrevButton,
	Next as PaginationNextButton,
	Ellipsis as PaginationEllipsis,
	Previous as PaginationPrevious,
	Next as PaginationNext,
};

export { createPaginationController, paginationRange } from "@ui-sdk/svelte/pagination";
