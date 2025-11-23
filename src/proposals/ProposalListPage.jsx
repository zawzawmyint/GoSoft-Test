import React, { useEffect, useState } from "react";

import { getProposalList, setProposalStatus } from "./service";

import Loading from "../Loading";
import Page from "../Page";
import ProposalList from "./ProposalList";

export const ProposalListPage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [proposals, setProposals] = useState([]);

  const fetchProposals = () => {
    setIsLoading(true);
    getProposalList()
      .then((proposals) => {
        setProposals(proposals);
      })
      .finally(() => setIsLoading(false));
  };
  useEffect(() => {
    fetchProposals();
  }, []);

  const updateProposalStatus = (id, status) => {
    console.log("updateProposalStatus id:", id, "status:", status);
    setProposals((previousProposals) => {
      return previousProposals.map((proposal) =>
        proposal.id === id ? { ...proposal, status } : proposal
      );
    });
    setProposalStatus(id, status);
  };

  return (
    <Page title="Call for Papers">
      {isLoading ? (
        <Loading />
      ) : (
        <ProposalList
          proposals={proposals}
          onProposalStatusUpdate={updateProposalStatus}
        />
      )}
    </Page>
  );
};

export default ProposalListPage;
