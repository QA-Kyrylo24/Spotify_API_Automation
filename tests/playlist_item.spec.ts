import { expect } from "@playwright/test";
import { test } from "../fixtures/fixtures";


test("Create Playlist item", async ({ createPlaylistAndGetID }) => {
  const { playListId, client } = createPlaylistAndGetID;
  const response = await client.playlist.addItemsToPlaylist(playListId, [
    "spotify:track:4iV5W9uYEdYUVa79Axb7Rh",
  ]);
  expect(response.status()).toBe(201);

  const body = await response.json();
  console.log("Snapshot ID:", body.snapshot_id);

  const itemsAddedResponse = await client.playlist.getPlaylistItems(playListId);
  expect(itemsAddedResponse.status()).toBe(200);
  const itemsAddedResponseBody = await itemsAddedResponse.json();
  console.log(itemsAddedResponseBody);
});

