import { useState, useCallback } from "react";

import { Header, Form, Input, SearchButton } from "./Searchbar.styled";

export default function Searchbar({ onSubmit }) {
  const [query, setQuery] = useState("");

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();

      if (!query.trim()) return;

      onSubmit(query);
    },
    [query, onSubmit]
  );

  const handleChange = useCallback((e) => {
    setQuery(e.target.value);
  }, []);

  return (
    <Header>
      <Form onSubmit={handleSubmit}>
        <SearchButton type="submit">Search</SearchButton>

        <Input
          type="text"
          autoComplete="off"
          autoFocus
          placeholder="Search images and photos"
          value={query}
          onChange={handleChange}
        />
      </Form>
    </Header>
  );
}
